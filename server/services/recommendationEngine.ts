import { partService } from "./partService";
import { Build, Part, UsageType } from "@shared/api";

const BUDGET_ALLOCATION: Record<UsageType, Record<string, number>> = {
    gaming: {
        gpu: 0.45,
        cpu: 0.2,
        ram: 0.1,
        motherboard: 0.1,
        storage: 0.08,
        psu: 0.05,
        case: 0.02,
    },
    workstation: {
        cpu: 0.35,
        gpu: 0.2,
        ram: 0.2,
        motherboard: 0.1,
        storage: 0.1,
        psu: 0.03,
        case: 0.02,
    },
    general: {
        cpu: 0.25,
        gpu: 0.2,
        ram: 0.15,
        motherboard: 0.15,
        storage: 0.15,
        psu: 0.05,
        case: 0.05,
    },
};

export const recommendationEngine = {
    generateBuild(budget: number, usage: UsageType): Build {
        const allocation = BUDGET_ALLOCATION[usage];
        const parts: Partial<Build["parts"]> = {};
        let currentTotal = 0;

        // Helper to find best part for a category within a target price
        const pickPart = (type: Part["type"], targetPrice: number): Part => {
            const available = partService.getPartsByType(type);
            // Sort by price descending to get the best possible part within budget
            // But also allow going slightly over if needed (up to 10%) if it's a critical component
            const sorted = available.sort((a, b) => b.price - a.price);

            let best = sorted.find((p) => p.price <= targetPrice * 1.1);
            if (!best) {
                // If nothing fits, take the cheapest one
                best = sorted[sorted.length - 1];
            }
            return best;
        };

        // Select core components first
        parts.gpu = pickPart("gpu", budget * allocation.gpu);
        parts.cpu = pickPart("cpu", budget * allocation.cpu);
        parts.ram = pickPart("ram", budget * allocation.ram);
        parts.motherboard = pickPart("motherboard", budget * allocation.motherboard);
        parts.storage = pickPart("storage", budget * allocation.storage);
        parts.psu = pickPart("psu", budget * allocation.psu);
        parts.case = pickPart("case", budget * allocation.case);

        // Calculate total
        const selectedParts = parts as Build["parts"];
        currentTotal = Object.values(selectedParts).reduce((sum, p) => sum + p.price, 0);

        // Basic performance estimation (mock logic)
        const gamingScore = Math.min(100, (selectedParts.gpu.price / 1000) * 100 + (selectedParts.cpu.price / 500) * 20);
        const workstationScore = Math.min(100, (selectedParts.cpu.price / 500) * 80 + (selectedParts.ram.price / 200) * 20);

        return {
            id: `build-${usage}-${Date.now()}`,
            totalPrice: currentTotal,
            parts: selectedParts,
            estimatedPerformance: {
                gaming: Math.round(gamingScore),
                workstation: Math.round(workstationScore),
            },
            usage,
        };
    },

    generateAllBuilds(budget: number): Build[] {
        const usageTypes: UsageType[] = ["gaming", "workstation", "general"];
        return usageTypes.map((usage) => this.generateBuild(budget, usage));
    },
};
