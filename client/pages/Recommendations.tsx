import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RecommendationResponse, Build } from "@shared/api";
import { toast } from "sonner";

const formSchema = z.object({
  budget: z.coerce.number().min(40000, "Budget must be at least ₹40,000").max(1000000, "Budget cannot exceed ₹10,00,000"),
});

export default function Recommendations() {
  const [builds, setBuilds] = useState<Build[]>([]);
  const [selectedBuild, setSelectedBuild] = useState<Build | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      budget: 80000,
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error("Failed to generate recommendation");
      }

      return res.json() as Promise<RecommendationResponse>;
    },
    onSuccess: (data) => {
      setBuilds(data.builds);
      toast.success("Builds generated successfully!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values);
  }

  const getUsageLabel = (usage: string) => {
    switch (usage) {
      case "gaming":
        return "Gaming Build";
      case "workstation":
        return "Workstation Build";
      case "general":
        return "General Use Build";
      default:
        return usage;
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">PC Build Recommender</h1>
          <p className="text-muted-foreground">
            Enter your budget to get custom PC build recommendations.
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6 shadow-sm max-w-md mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget (₹)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="80000" {...field} />
                    </FormControl>
                    <FormDescription>
                      Minimum ₹40,000 required for a complete build.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Builds...
                  </>
                ) : (
                  "Generate Recommendations"
                )}
              </Button>
            </form>
          </Form>
        </div>

        {builds.length > 0 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold mb-4">Recommended Builds</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {builds.map((build) => (
                <Card
                  key={build.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedBuild(build)}
                >
                  <CardHeader>
                    <CardTitle className="text-xl">{getUsageLabel(build.usage)}</CardTitle>
                    <CardDescription className="text-2xl font-bold text-green-600">
                      ₹{build.totalPrice.toLocaleString("en-IN")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p><strong>CPU:</strong> {build.parts.cpu.name.substring(0, 30)}...</p>
                      <p><strong>GPU:</strong> {build.parts.gpu.name.substring(0, 30)}...</p>
                      <p className="text-primary mt-2">Click to view details</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      <Dialog open={selectedBuild !== null} onOpenChange={() => setSelectedBuild(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {selectedBuild && getUsageLabel(selectedBuild.usage)}
            </DialogTitle>
          </DialogHeader>
          {selectedBuild && (
            <div className="space-y-4">
              <div className="text-3xl font-bold text-green-600">
                ₹{selectedBuild.totalPrice.toLocaleString("en-IN")}
              </div>

              <div className="grid gap-4">
                {Object.entries(selectedBuild.parts).map(([type, part]) => (
                  <Card key={type}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm uppercase text-muted-foreground">
                        {type}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="font-semibold">{part.name}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{part.brand}</span>
                        <span className="font-bold text-green-600">
                          ₹{part.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
