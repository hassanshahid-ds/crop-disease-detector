import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // FastAPI backend ko forward karna
    const backendRes = await fetch("http://localhost:8000/predict", {
      method: "POST",
      body: formData,
    });

    const data = await backendRes.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: "Backend error", details: err.message }, { status: 500 });
  }
}
