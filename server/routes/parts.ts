import { Request, Response } from "express";
import { partService } from "../services/partService";

export const handleGetParts = (req: Request, res: Response) => {
    const { query, type, page, limit } = req.query;

    const pageNum = page ? parseInt(page as string) : 1;
    const limitNum = limit ? parseInt(limit as string) : 20;

    const results = partService.getPaginatedParts(
        pageNum,
        limitNum,
        query as string,
        type as string
    );

    res.json(results);
};

export const handleGetPartById = (req: Request, res: Response) => {
    const { id } = req.params;
    const part = partService.getPartById(id);

    if (!part) {
        res.status(404).json({ error: "Part not found" });
        return;
    }

    res.json(part);
};
