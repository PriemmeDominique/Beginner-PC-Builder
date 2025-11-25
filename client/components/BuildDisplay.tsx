import { Build, Part } from "@shared/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PartCard } from "./PartCard";

interface BuildDisplayProps {
    build: Build;
}

export function BuildDisplay({ build }: BuildDisplayProps) {
    const partsList = Object.entries(build.parts) as [string, Part][];

    return (
        <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex justify-between items-center text-2xl">
                        <span>Recommended Build</span>
                        <span className="text-primary">₹{build.totalPrice.toLocaleString("en-IN")}</span>
                    </CardTitle>
                    <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold">Gaming Score:</span>
                            <div className="h-2 w-24 bg-secondary rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-green-500"
                                    style={{ width: `${build.estimatedPerformance.gaming}%` }}
                                />
                            </div>
                            <span>{build.estimatedPerformance.gaming}/100</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold">Workstation Score:</span>
                            <div className="h-2 w-24 bg-secondary rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-500"
                                    style={{ width: `${build.estimatedPerformance.workstation}%` }}
                                />
                            </div>
                            <span>{build.estimatedPerformance.workstation}/100</span>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {partsList.map(([key, part]) => (
                    <PartCard key={part.id} part={part} />
                ))}
            </div>
        </div>
    );
}
