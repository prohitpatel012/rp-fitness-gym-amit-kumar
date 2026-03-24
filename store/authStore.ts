import {create} from "zustand"
import { persist } from "zustand/middleware"



interface User {
    id: number,
    name: string,
    email: string,
    role: string
}


interface AuthState {

    user : User | null,
    loading: boolean,
    setUser: (user: User | null) => void,
    logout: () => Promise<void>

}

export const useAuthStore = create<AuthState>()(
    persist((set, get) => ({
        user: null,
        loading: true,
        setUser: (user) => set({ user , loading : false}),
        logout: async () => {
            try {
                // Call the logout API to clear server-side session
                await fetch("/api/auth/logout", {
                    method: "POST",
                });
            } catch (error) {
                console.error("Error during logout:", error);
            }

            // Clear the persisted storage
            localStorage.removeItem("auth-storage");
            set({ user: null, loading: false });
        }
    }), {
        name: "auth-storage",
        storage: {
            getItem: (name) => {
                const item = localStorage.getItem(name);
                return item ? JSON.parse(item) : null;
            },
            setItem: (name, value) => {
                localStorage.setItem(name, JSON.stringify(value));
            },
            removeItem: (name) => {
                localStorage.removeItem(name);
            }
        }
    })
)

