import { NextResponse } from "next/server";
import User from "../../models/User";
import dbConnect from "@lib/dbConnect";

export async function POST(request) {
  await dbConnect();

  const { email, password } = await request.json();

  try {
    const newUser = await User.create({ email, password });
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
