import { withAuth } from "@/lib/authMiddleware";
// File: app/(backend)/api/case-studies/route.js

import { connectDB } from "@/lib/mongoose";
import { CaseStudy } from "@/lib/models/CaseStudy";
import { NextResponse } from "next/server";

async function handlePATCH(request) {
  try {
    await connectDB();

    const { _id, title, description, content, image } = await request.json();

    const updatedCaseStudy = await CaseStudy.findByIdAndUpdate(
      _id,
      { title, description, content, image },
      { new: true }
    );

    if (!updatedCaseStudy) {
      return NextResponse.json({ error: "Case study not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Case study updated successfully", caseStudy: updatedCaseStudy },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating case study:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const PATCH = withAuth(handlePATCH);
