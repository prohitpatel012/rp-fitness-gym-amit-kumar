
import { NextResponse, NextRequest } from 'next/server';
import pool from "@/lib/db";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key"

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json()
        // validation

        if (!email || !password) {
            return NextResponse.json({ error: "Email and Password Required" }, { status: 404 })
        }
        // check existing user
        const existing_user = await pool.query('select id, name, email, password from users where email = $1', [email])
        if (existing_user.rows.length === 0) {
            return NextResponse.json({ error: "Invalid Email or Password" }, { status: 400 })
        }

        const user = existing_user.rows[0]
        // compare password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return NextResponse.json({ error: "Invalid Email or Password" }, { status: 400 })
        }

        // generate token
        const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
        // response
        const response = NextResponse.json({ message: "Login Successful", token, user: { id: user.id, name: user.name, email: user.email } })

       response.cookies.set("GYM-Cookie", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60, // 7 days

        })

        return response

    } catch (error) {
        console.log(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}

