import { Part } from "@shared/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PartCardProps {
    part: Part;
    onClick?: () => void;
}

export function PartCard({ part, onClick }: PartCardProps) {
    return (
        <Card
            className="hover:shadow-lg transition-shadow cursor-pointer h-full"
            onClick={onClick}
        >
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <Badge variant="outline" className="mb-2 capitalize">
                        {part.type}
                    </Badge>
                    <span className="font-bold text-green-600">₹{part.price.toLocaleString("en-IN")}</span>
                </div>
                <CardTitle className="text-lg leading-tight">{part.name}</CardTitle>
                {part.score && (
                    <div className="flex gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                            AI Score: {part.score}
                        </Badge>
                        {part.rank && (
                            <Badge variant="secondary" className="text-xs">
                                Rank: #{part.rank}
                            </Badge>
                        )}
                    </div>
                )}
            </CardHeader>
            <CardContent>
                <div className="text-sm text-muted-foreground">
                    <p className="font-medium">{part.brand}</p>
                    <div className="mt-2 space-y-1">
                        {Object.entries(part.specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-xs">
                                <span className="capitalize">{key}:</span>
                                <span className="font-medium">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
