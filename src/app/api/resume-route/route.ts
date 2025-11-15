import { NextRequest, NextResponse } from "next/server";
import Resume from "@/lib/schema/create_resume";
import db from "@/lib/mongoose";
import { getTokenFromRequest, verifyToken } from "@/lib/jwt";

export const GET = async (req: NextRequest) => {
  try {
    await db();

    // Get and verify token
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // Find resumes for this user
    const resumes = await Resume.find({ userId: payload.userId }).sort({
      updatedAt: -1,
    });

    return NextResponse.json({ data: resumes || [] }, { status: 200 });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
};

export const POST = async (req: NextRequest) => {
  try {
    await db();

    // Get and verify token
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const data = await req.json();

    // Create resume with userId
    const created = await Resume.create({
      ...data,
      userId: payload.userId,
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
};