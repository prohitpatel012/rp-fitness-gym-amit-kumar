'use client'

import { useAuthStore } from "@/store/authStore"
import { useEffect } from "react"

export default function AuthProvider({ children }: { children: React.ReactNode }) {

    const setUser = useAuthStore((state) => state.setUser)


    useEffect(() => {
        const fetchUser = async () => {
            try {

                const res = await fetch("/api/auth/me")
                if (res.ok) {
                    const data = await res.json()
                    setUser(data.user)
                } else {
                    setUser(null)
                }
            } catch (error) {
                setUser(null)
            }
        }

        fetchUser()
    }, [setUser])
    return (
        <div>
            {children}
        </div>
    )
}