import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search as SearchIcon, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PartCard } from "@/components/PartCard";
import { Part } from "@shared/api";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("score");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["parts", searchQuery, selectedType, page],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append("query", searchQuery);
      if (selectedType && selectedType !== "all") params.append("type", selectedType);
      params.append("page", page.toString());
      params.append("limit", "20");

      const res = await fetch(`/api/parts?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch parts");
      return res.json() as Promise<{ data: Part[]; total: number; page: number; totalPages: number }>;
    },
  });

  const parts = data?.data || [];
  const totalPages = data?.totalPages || 1;

  const sortedParts = [...parts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "score") return (b.score || 0) - (a.score || 0);
    return 0;
  });

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Part Search</h1>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search parts..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1); // Reset to page 1 on search
                }}
              />
            </div>

            <Select value={selectedType} onValueChange={(val) => {
              setSelectedType(val);
              setPage(1); // Reset to page 1 on filter change
            }}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="cpu">CPU</SelectItem>
                <SelectItem value="gpu">GPU</SelectItem>
                <SelectItem value="ram">RAM</SelectItem>
                <SelectItem value="motherboard">Motherboard</SelectItem>
                <SelectItem value="storage">Storage</SelectItem>
                <SelectItem value="psu">Power Supply</SelectItem>
                <SelectItem value="case">Case</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="score">Best Value (AI)</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedParts.map((part) => (
                <PartCard key={part.id} part={part} />
              ))}
              {sortedParts.length === 0 && (
                <div className="col-span-full text-center py-20 text-muted-foreground">
                  No parts found matching your criteria.
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="flex items-center px-4 text-sm font-medium">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
