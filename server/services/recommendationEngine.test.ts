import { describe, it, expect } from "vitest";
import { recommendationEngine } from "./recommendationEngine";

describe("recommendationEngine", () => {
    it("should generate a build within budget for gaming", () => {
        const budget = 120000;
        const build = recommendationEngine.generateBuild(budget, "gaming");

        expect(build.totalPrice).toBeLessThanOrEqual(budget * 1.1); // Allow slight overflow as per logic
        expect(build.parts.gpu).toBeDefined();
        expect(build.parts.cpu).toBeDefined();
        expect(build.parts.ram).toBeDefined();

        // Gaming should prioritize GPU
        expect(build.parts.gpu.price).toBeGreaterThan(build.parts.cpu.price);
    });

    it("should generate a build within budget for workstation", () => {
        const budget = 120000;
        const build = recommendationEngine.generateBuild(budget, "workstation");

        expect(build.totalPrice).toBeLessThanOrEqual(budget * 1.1);

        // Workstation might have more balanced or CPU heavy allocation
        // In our logic, CPU allocation is 0.35 vs GPU 0.2 for workstation
        expect(build.parts.cpu.price).toBeGreaterThanOrEqual(build.parts.gpu.price);
    });

    it("should handle low budget gracefully", () => {
        const budget = 40000;
        const build = recommendationEngine.generateBuild(budget, "general");

        expect(build.parts.cpu).toBeDefined();
        expect(build.parts.gpu).toBeDefined();
        expect(build.totalPrice).toBeGreaterThan(0);
    });
});
