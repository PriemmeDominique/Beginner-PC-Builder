import { Part } from "@shared/api";

export const rankingService = {
    calculateScore(part: Part): number {
        let score = 0;
        const price = part.price > 0 ? part.price : 1; // Avoid division by zero

        switch (part.type) {
            case "cpu":
                const cores = Number(part.specs.core_count) || 4;
                const clock = Number(part.specs.core_clock) || 3.5;
                // Simple heuristic: Cores * Clock / Price
                score = (cores * clock * 1000) / price;
                break;

            case "gpu":
                const memory = Number(part.specs.memory) || 4;
                const boost = Number(part.specs.boost_clock) || 1500;
                // Heuristic: VRAM * Boost Clock / Price
                score = (memory * boost * 100) / price;
                break;

            case "ram":
                // Extract capacity from name if possible, or assume 8GB/16GB
                // This is harder without clean data, but we'll try to use what's in specs
                // Assuming specs might have 'capacity' or we parse it.
                // For now, let's use a placeholder or try to parse from name if specs are missing
                const capacityMatch = part.name.match(/(\d+)GB/);
                const capacity = capacityMatch ? parseInt(capacityMatch[1]) : 8;
                const speedMatch = part.name.match(/(\d+)MHz/); // or from specs
                const speed = speedMatch ? parseInt(speedMatch[1]) : 3200;

                score = (capacity * speed) / price;
                break;

            case "storage":
                const storageCapacityMatch = part.name.match(/(\d+)(TB|GB)/);
                let storageCapacity = 0;
                if (storageCapacityMatch) {
                    storageCapacity = parseInt(storageCapacityMatch[1]);
                    if (storageCapacityMatch[2] === "TB") storageCapacity *= 1000;
                } else {
                    storageCapacity = 500;
                }
                score = (storageCapacity * 10) / price;
                break;

            default:
                // For other parts, maybe just value (lower price is better? or just neutral)
                // Let's give a base score
                score = 10000 / price;
                break;
        }

        return Math.round(score * 100) / 100;
    }
};
