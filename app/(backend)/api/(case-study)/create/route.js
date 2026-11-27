import { withAuth } from "@/lib/authMiddleware";
// File: app/(backend)/api/case-studies/route.js

import { connectDB } from "@/lib/mongoose";
import { CaseStudy } from "@/lib/models/CaseStudy";
import { NextResponse } from "next/server";

async function handlePOST(request) {
  try {
    await connectDB();

    const { title, description, content, image } = await request.json();


    // Basic validation (optional but recommended)
    if (!title || !description || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Create the case study
    const caseStudy = await CaseStudy.create({ title, description, content, image });

    return NextResponse.json(
      { message: "Case study stored successfully", caseStudy },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating case study:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const POST = withAuth(handlePOST);
