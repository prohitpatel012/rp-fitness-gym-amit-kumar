import { cookies } from "next/headers";

import { NextResponse } from "next/server";

import jwt from "jsonwebtoken";
import pool from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key";

export async function GET() {

    try {

        const token = (await cookies()).get("GYM-Cookie")?.value

        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const decoded: any = jwt.verify(token, JWT_SECRET)
        const user_id = decoded.id
        const result = await pool.query("SELECT * FROM users WHERE id = $1", [user_id])
        const user = result.rows[0]
        if (!user) {
            return NextResponse.json({ error: "User Not Found" }, { status: 404 })
        }

        return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } })



    } catch (error) {
        console.error("Error fetching user:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
