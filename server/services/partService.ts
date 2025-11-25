import fs from "fs";
import path from "path";
import { Part } from "@shared/api";
import { rankingService } from "./rankingService";

const DATA_DIR = path.join(process.cwd(), "dataset");

const FILE_MAPPING: Record<string, Part["type"]> = {
    "cpu.json": "cpu",
    "video-card.json": "gpu",
    "memory.json": "ram",
    "motherboard.json": "motherboard",
    "internal-hard-drive.json": "storage",
    "power-supply.json": "psu",
    "case.json": "case"
};

let partsCache: Part[] = [];

export const partService = {
    initialize() {
        try {
            partsCache = [];
            console.log("Initializing PartService with data from:", DATA_DIR);

            for (const [filename, type] of Object.entries(FILE_MAPPING)) {
                const filePath = path.join(DATA_DIR, filename);
                if (fs.existsSync(filePath)) {
                    const data = fs.readFileSync(filePath, "utf-8");
                    const items = JSON.parse(data);

                    const mappedParts: Part[] = items
                        .filter((item: any) => item.price !== null && item.price > 0)
                        .map((item: any, index: number) => {
                            const part: Part = {
                                id: `${type}-${index}`, // Generate a unique ID
                                name: item.name,
                                type: type,
                                price: Math.round(item.price * 85), // Convert USD to INR (approx rate)
                                brand: item.name.split(" ")[0],
                                specs: item,
                                image: item.image
                            };
                            part.score = rankingService.calculateScore(part);
                            return part;
                        });

                    // Calculate Ranks within the category
                    mappedParts.sort((a, b) => (b.score || 0) - (a.score || 0));
                    mappedParts.forEach((p, i) => p.rank = i + 1);

                    partsCache.push(...mappedParts);
                    console.log(`Loaded ${mappedParts.length} ${type}s`);
                } else {
                    console.warn(`Warning: Data file not found: ${filename}`);
                }
            }
            console.log(`Total loaded parts: ${partsCache.length}`);
        } catch (error) {
            console.error("Failed to load parts data:", error);
            partsCache = [];
        }
    },

    getAllParts(): Part[] {
        return partsCache;
    },

    getPartsByType(type: Part["type"]): Part[] {
        return partsCache.filter((p) => p.type === type);
    },

    searchParts(query: string): Part[] {
        const lowerQuery = query.toLowerCase();
        return partsCache.filter(
            (p) =>
                p.name.toLowerCase().includes(lowerQuery) ||
                p.brand.toLowerCase().includes(lowerQuery)
        );
    },

    getPaginatedParts(
        page: number = 1,
        limit: number = 20,
        query?: string,
        type?: string
    ): { data: Part[]; total: number; page: number; totalPages: number } {
        let filtered = partsCache;

        if (type && type !== "all") {
            filtered = filtered.filter((p) => p.type === type);
        }

        if (query) {
            const lowerQuery = query.toLowerCase();
            filtered = filtered.filter(
                (p) =>
                    p.name.toLowerCase().includes(lowerQuery) ||
                    p.brand.toLowerCase().includes(lowerQuery)
            );
        }

        const total = filtered.length;
        const totalPages = Math.ceil(total / limit);
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const data = filtered.slice(startIndex, endIndex);

        return {
            data,
            total,
            page,
            totalPages,
        };
    },

    getPartById(id: string): Part | undefined {
        return partsCache.find((p) => p.id === id);
    },
};

// Initialize on load
partService.initialize();
