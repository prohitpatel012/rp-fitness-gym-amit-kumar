import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        // Clear the JWT cookie
        (await cookies()).delete("GYM-Cookie");

        return NextResponse.json({ message: "Logged out successfully" });
    } catch (error) {
        console.error("Error during logout:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}