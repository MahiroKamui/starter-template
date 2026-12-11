"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { redirect } from "next/navigation"
import { authClient } from "@/lib/auth-client"


export default function Login() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const login = async (e: any) => {
        e.preventDefault()

        const { data, error } = await authClient.signIn.email({
                email,
                password,
                rememberMe: true
            },
            {
                onRequest: (ctx) => console.log("One second..."),

                onSuccess: (ctx) => redirect("/"),

                onError: (ctx) => alert(ctx.error.message)
            })
    }


    return (
        <div className="flex flex-col flex-1 items-center justify-center w-full">
            <form onSubmit={login} className="w-full max-w-md border-2 border-neutral-800 rounded-lg">

                <div className="w-full p-3 rounded-t-lg">
                    <h2 className="text-center text-2xl font-medium">Login</h2>
                </div>

                <div className="flex flex-col gap-8 items-center w-full p-3 pt-5 pb-5">

                    <div className="flex flex-col gap-1">
                        <p className="text-lg font-medium">Email</p>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            className="p-1 border-0 border-transparent outline-1 outline-neutral-500 rounded-lg focus:brightness-150 hover:brightness-150"
                            // type="email"
                            placeholder="example@eg.com"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="text-lg font-medium">Password</p>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            className="p-1 border-0 border-transparent outline-1 outline-neutral-500 rounded-lg focus:brightness-150 hover:brightness-150"
                            type="password"
                            placeholder="Don't put 'password'"
                            required
                        />
                    </div>
                </div>

                <div className="flex flex-row gap-0.5 justify-center w-full p-3 rounded-b-lg">
                    <button
                        className="antialiased p-1 pl-3 pr-3 text-zinc-900 text-shadow-2xs text-shadow-neutral-400 tracking-wide font-medium bg-zinc-100 border-0 border-transparent outline-1 outline-neutral-500 rounded-r-lg hover:cursor-pointer hover:brightness-90"
                        type="submit"
                    >
                        Log in
                    </button>

                </div>
            </form>

        </div>
    )
}