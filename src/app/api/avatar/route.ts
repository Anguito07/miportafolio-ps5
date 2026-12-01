import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const candidates = [
    path.join(process.cwd(), "public", "avatar.jpg"),
    path.join(process.cwd(), "avatar.jpg"),
    path.join(process.cwd(), "public", "avatar.png"),
    path.join(process.cwd(), "avatar.png"),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const buffer = fs.readFileSync(filePath);
      const isPng = filePath.endsWith(".png");
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "Content-Type": isPng ? "image/png" : "image/jpeg",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
  }

  return new NextResponse(null, { status: 404 });
}
