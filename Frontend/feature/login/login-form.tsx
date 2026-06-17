"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Mail, Lock, User, ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { useAuthStore } from "@/store/authStore"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type LoginFormProps = {
  mode?: "login" | "signup"
}

export default function LoginForm({ mode = "login" }: LoginFormProps) {
  const router = useRouter()
  const isSignup = mode === "signup"
  const loginAction = useAuthStore((state) => state.login)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)

    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())

    if (isSignup && data.password !== data.confirmPassword) {
      toast.error("Passwords do not match")
      setIsLoading(false)
      return
    }

    try {
      const endpoint = isSignup ? "/api/auth/register" : "/api/auth/login"
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || "Authentication failed")
      }

      loginAction(result.user)
      toast.success(isSignup ? "Account created successfully" : "Logged in successfully")
      router.push("/")
    } catch (error: any) {
      toast.error(error.message || "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-lg border bg-white shadow-sm lg:grid-cols-[1fr_0.85fr]">
          <section className="hidden bg-gray-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
              <ShoppingBag className="h-7 w-7" />
              E-Store
            </Link>

            <div className="space-y-5">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-300">
                Shop faster
              </p>
              <h1 className="max-w-md text-4xl font-bold leading-tight">
                Your next favorite product is waiting.
              </h1>
              <p className="max-w-md text-sm leading-6 text-gray-300">
                Sign in to track your cart, keep your wishlist close, and pick up
                right where you left off.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-sm text-gray-300">
              <div className="rounded-md border border-white/10 p-3">
                <p className="text-xl font-semibold text-white">24/7</p>
                Support
              </div>
              <div className="rounded-md border border-white/10 p-3">
                <p className="text-xl font-semibold text-white">Easy</p>
                Returns
              </div>
              <div className="rounded-md border border-white/10 p-3">
                <p className="text-xl font-semibold text-white">Secure</p>
                Checkout
              </div>
            </div>
          </section>

          <section className="flex items-center justify-center p-5 sm:p-8">
            <Card className="w-full max-w-md rounded-lg border-0 shadow-none">
              <CardHeader className="space-y-2 px-0">
                <CardTitle className="text-3xl font-bold text-gray-950">
                  {isSignup ? "Create account" : "Welcome back"}
                </CardTitle>
                <CardDescription>
                  {isSignup
                    ? "Create your E-Store account to save carts and wishlist items."
                    : "Log in to continue shopping from your saved cart."}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-0">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  {isSignup && (
                    <label className="block space-y-2">
                      <span className="text-sm font-medium text-gray-900">
                        Full name
                      </span>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <Input
                          className="h-11 pl-10"
                          name="name"
                          placeholder="Enter your name"
                          required
                          type="text"
                        />
                      </div>
                    </label>
                  )}

                  <label className="block space-y-2">
                    <span className="text-sm font-medium text-gray-900">
                      Email address
                    </span>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        className="h-11 pl-10"
                        name="email"
                        placeholder="you@example.com"
                        required
                        type="email"
                      />
                    </div>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium text-gray-900">
                      Password
                    </span>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        className="h-11 pl-10"
                        minLength={6}
                        name="password"
                        placeholder="Enter password"
                        required
                        type="password"
                      />
                    </div>
                  </label>

                  {isSignup && (
                    <label className="block space-y-2">
                      <span className="text-sm font-medium text-gray-900">
                        Confirm password
                      </span>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <Input
                          className="h-11 pl-10"
                          minLength={6}
                          name="confirmPassword"
                          placeholder="Confirm password"
                          required
                          type="password"
                        />
                      </div>
                    </label>
                  )}

                  {!isSignup && (
                    <div className="flex justify-end">
                      <button
                        className="text-sm font-medium text-gray-950 hover:underline"
                        type="button"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  <Button className="h-11 w-full" size="lg" type="submit" disabled={isLoading}>
                    {isLoading ? "Please wait..." : (isSignup ? "Create account" : "Log in")}
                  </Button>
                </form>
              </CardContent>

              <CardFooter className="justify-center px-0 text-sm text-gray-600">
                {isSignup ? "Already have an account?" : "New to E-Store?"}
                <Link
                  className="ml-1 font-semibold text-gray-950 hover:underline"
                  href={isSignup ? "/login" : "/signup"}
                >
                  {isSignup ? "Log in" : "Create an account"}
                </Link>
              </CardFooter>
            </Card>
          </section>
        </div>
      </div>
    </main>
  )
}
