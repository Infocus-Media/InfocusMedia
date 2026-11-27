import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { User } from "./models/User";
import { connectDB } from "./mongoose";

const unauthorized = (message = "Unauthorized") =>
  NextResponse.json({ error: message }, { status: 401 });

export const authenticateToken = async (request) => {
  // Only accept "Authorization: Bearer <token>". We deliberately do NOT read the
  // token from the body: that would consume the stream (breaking multipart
  // uploads) and makes tokens easier to leak into logs.
  const authHeader = request.headers.get("authorization") || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return { error: unauthorized("Access token required"), user: null };
  }

  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not configured");
    return {
      error: NextResponse.json({ error: "Server misconfiguration" }, { status: 500 }),
      user: null,
    };
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return { error: unauthorized("Invalid or expired token"), user: null };
  }

  try {
    await connectDB();
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return { error: unauthorized("Invalid or expired token"), user: null };
    }
    return {
      error: null,
      user: { id: user._id, email: user.email, name: user.name },
    };
  } catch (error) {
    console.error("Authentication error:", error);
    return {
      error: NextResponse.json({ error: "Internal server error" }, { status: 500 }),
      user: null,
    };
  }
};

// Higher-order function to wrap API route handlers with authentication.
// Usage: export const POST = withAuth(async (request, context) => { ... });
export const withAuth = (handler) => {
  return async (request, context) => {
    const { error, user } = await authenticateToken(request);
    if (error) return error;

    request.user = user;
    return handler(request, context);
  };
};
