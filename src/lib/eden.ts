import { treaty } from "@elysiajs/eden";
import type { app } from "@/app/api/[[...slug]]/route";

export const api = treaty<app>("localhost:3000").api;
