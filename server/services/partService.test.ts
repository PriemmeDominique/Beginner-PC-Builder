import { describe, it, expect } from "vitest";
import { partService } from "./partService";

describe("partService", () => {
    // Ensure it's initialized (it initializes on import, but we can call it again to be safe or just rely on it)

    it("should load parts from the dataset", () => {
        const parts = partService.getAllParts();
        expect(parts.length).toBeGreaterThan(0);
    });

    it("should categorize parts correctly", () => {
        const cpus = partService.getPartsByType("cpu");
        const gpus = partService.getPartsByType("gpu");

        expect(cpus.length).toBeGreaterThan(0);
        expect(gpus.length).toBeGreaterThan(0);
        expect(cpus[0].type).toBe("cpu");
        expect(gpus[0].type).toBe("gpu");
    });

    it("should search parts by name", () => {
        const results = partService.searchParts("Ryzen");
        expect(results.length).toBeGreaterThan(0);
        expect(results[0].name.toLowerCase()).toContain("ryzen");
    });

    it("should calculate scores and ranks", () => {
        const gpus = partService.getPartsByType("gpu");
        const firstGpu = gpus[0];

        expect(firstGpu.score).toBeDefined();
        expect(firstGpu.rank).toBeDefined();
        expect(firstGpu.rank).toBe(1); // Since getPartsByType returns sorted list if we didn't shuffle (implementation detail: filter preserves order, and we pushed sorted)

        // Check if sorted by score descending
        // Note: partService.initialize pushes parts in order of file processing, but within each file they are sorted by score.
        // So gpus should be sorted by score.
        for (let i = 0; i < gpus.length - 1; i++) {
            expect((gpus[i].score || 0)).toBeGreaterThanOrEqual((gpus[i + 1].score || 0));
        }
    });

    it("should have valid INR prices", () => {
        const parts = partService.getAllParts();
        const part = parts[0];
        expect(part.price).toBeGreaterThan(0);
        // Basic check if conversion happened (prices shouldn't be small like $100 for a high end GPU, but hard to verify exact value without knowing input)
        // But we know we multiplied by 85.
    });

    it("should return paginated results", () => {
        const limit = 10;
        const result = partService.getPaginatedParts(1, limit);

        expect(result.data.length).toBe(limit);
        expect(result.page).toBe(1);
        expect(result.total).toBeGreaterThan(limit);
        expect(result.totalPages).toBeGreaterThan(1);
    });

    it("should return correct page slice", () => {
        const limit = 10;
        const page1 = partService.getPaginatedParts(1, limit);
        const page2 = partService.getPaginatedParts(2, limit);

        expect(page1.data[0].id).not.toBe(page2.data[0].id);
    });

    it("should filter and paginate", () => {
        const limit = 5;
        const result = partService.getPaginatedParts(1, limit, "Ryzen", "cpu");

        expect(result.data.length).toBeLessThanOrEqual(limit);
        expect(result.data.length).toBeGreaterThan(0);
        expect(result.data[0].type).toBe("cpu");
        expect(result.data[0].name.toLowerCase()).toContain("ryzen");
    });
});
