import { createHandlers } from "@/lib/navidad/api";
const handlers=createHandlers();
export async function GET(request:Request){return handlers.GET(request);}
export async function POST(request:Request){return handlers.POST(request);}
