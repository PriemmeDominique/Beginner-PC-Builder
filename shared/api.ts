export interface Part {
  id: string;
  name: string;
  type: "cpu" | "gpu" | "ram" | "motherboard" | "storage" | "psu" | "case";
  price: number;
  brand: string;
  image?: string;
  specs: Record<string, string | number>;
  score?: number;
  rank?: number;
}

export interface Build {
  id: string;
  totalPrice: number;
  parts: {
    cpu: Part;
    gpu: Part;
    ram: Part;
    motherboard: Part;
    storage: Part;
    psu: Part;
    case: Part;
  };
  estimatedPerformance: {
    gaming: number; // 0-100
    workstation: number; // 0-100
  };
  usage: UsageType;
}

export type UsageType = "gaming" | "workstation" | "general";

export interface RecommendationRequest {
  budget: number;
  usage: UsageType;
}

export interface RecommendationResponse {
  builds: Build[];
}
