import { Request, Response } from "express";
import { recommendationEngine } from "../services/recommendationEngine";
import { RecommendationRequest } from "@shared/api";

export const handleRecommend = (req: Request, res: Response) => {
    try {
        const { budget } = req.body;

        if (!budget) {
            res.status(400).json({ error: "Budget is required" });
            return;
        }

        const builds = recommendationEngine.generateAllBuilds(budget);
        res.json({ builds });
    } catch (error) {
        console.error("Recommendation error:", error);
        res.status(500).json({ error: "Failed to generate recommendation" });
    }
};
