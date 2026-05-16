import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: 1,
      name: "Jollibee",
      description: "Famous Filipino fast food"
    },
    {
      id: 2,
      name: "McDonald's",
      description: "Global burger chain"
    },
    {
      id: 3,
      name: "Mang Inasal",
      description: "Grilled chicken & unlimited rice"
    }
  ]);
}