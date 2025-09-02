
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import mongoose from "mongoose";

// Define the Project schema
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  link: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);

export async function POST(request: Request) {
  try {
    // Connect to MongoDB
    await dbConnect();

    // Parse request body (assuming JSON payload from a form)
    const { title, description, link } = await request.json();

    if (!title || !description) {
      return NextResponse.json(
        { success: false, message: "Title and description are required" },
        { status: 400 }
      );
    }

    // Create and save the project
    const project = new Project({ title, description, link });
    await project.save();

    return NextResponse.json(
      { success: true, message: "Project added successfully", data: project },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Project API error:", error);
    return NextResponse.json(
      { success: false, message: `Failed to add project: ${error.message || "Server error"}` },
      { status: 500 }
    );
  }
}

// Optional: GET to retrieve projects (for testing)
export async function GET() {
  try {
    await dbConnect();
    const projects = await Project.find().lean();
    return NextResponse.json({ success: true, data: projects });
  } catch (error: any) {
    console.error("Project API error:", error);
    return NextResponse.json(
      { success: false, message: `Failed to fetch projects: ${error.message || "Server error"}` },
      { status: 500 }
    );
  }
}