import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from 'bcrypt'



interface RegisterBody {
    name?: string,
    email?: string,
    password?: string
}

export async function POST(req: NextRequest) {
    try {

        const body: RegisterBody = await req.json()
        const { name, email, password } = body
        // validation

        if (!email || !password) {
            return NextResponse.json({ error: "Email and Password Required" }, { status: 404 })
        }

        // check existing user

        const existing_user = await pool.query('select id from users where email = $1', [email])

        if (existing_user.rows.length > 0) {
            return NextResponse.json({ error: "User Already Exist kindly singin" }, { status: 400 })
        }

        // Hash password

        const hashPassword: string = await bcrypt.hash(password, 10)

        // insert User

        const result = await pool.query(
            `INSERT INTO users(name, email, password)
   VALUES($1, $2, $3)
   RETURNING id, name, email`,
            [name ?? null, email, hashPassword]
        )

        const user = result.rows[0]

        // response

        return NextResponse.json({ message: "User Registed Successfully", user })



    } catch (error) {
        console.log(error)

        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })

    }

}


