import type { Services } from "./types";
import { apiServices } from "./api";
import { mockServices } from "./mock";

export * from "./types";

export const services: Services = process.env.NEXT_PUBLIC_USE_MOCKS === "true" ? mockServices : apiServices;
