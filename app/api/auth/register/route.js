import { NextResponse } from "next/server";
import dbConnect from "@lib/dbConnect";
import User from "@/models/User";

export async function POST(request) {
  try {
    await dbConnect();

    const { name, email, password } = await request.json();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User with this email already exists" },
        { status: 409 }
      );
    }

    // Create new user (password will be hashed by the model pre-save hook)
    const newUser = await User.create({
      name,
      email,
      password,
    });

    // Return user without sensitive information
    return NextResponse.json(
      {
        message: "User registered successfully",
        user: {
          id: newUser._id.toString(),
          name: newUser.name,
          email: newUser.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Registration failed", error: error.message },
      { status: 500 }
    );
  }
}
