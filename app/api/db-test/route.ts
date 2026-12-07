
import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    const result = await db.execute(sql`SELECT current_database() AS database`);

    return NextResponse.json({
      success: true,
      message: "Database connection successful",
      result: result.rows,
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}
