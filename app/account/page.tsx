"use client"

import { useEffect } from 'react'
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useStore } from '@/lib/store'
import { useAuth } from '@/lib/auth' // Assuming useAuth is still needed for demo logins
import { User, ShoppingBag, LogOut, Settings, Package, CreditCard, MapPin } from 'lucide-react'

export default function AccountPage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useStore() // Use useStore for auth state
  const { demoLogin, demoAdminLogin } = useAuth(); // Use demo logins from useAuth

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth') // Redirect to sign-in if not authenticated
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Redirecting to sign-in...</p>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-4xl font-bold text-foreground mb-8 text-center">My Account</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Profile Card */}
        <Card className="md:col-span-1 morphic-blur animate-fade-in">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-2xl font-bold">Profile</CardTitle>
            <User className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Name</p>
              <p className="text-lg font-semibold">{user.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="text-lg font-semibold">{user.email}</p>
            </div>
            {user.phone && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Phone</p>
                <p className="text-lg font-semibold">{user.phone}</p>
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-muted-foreground">Role</p>
              <p className="text-lg font-semibold capitalize">{user.role}</p>
            </div>
            <Button onClick={handleLogout} className="w-full btn-hover-lift" variant="destructive">
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </Button>
          </CardContent>
        </Card>

        {/* Account Navigation / Quick Links */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link href="/account/orders">
            <Card className="h-full flex flex-col justify-between morphic-blur animate-fade-in delay-100 hover:shadow-lg transition-shadow duration-300 btn-hover-lift">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-bold">My Orders</CardTitle>
                <ShoppingBag className="h-6 w-6 text-primary" />
              </CardHeader>
              <CardContent>
                <CardDescription>View your order history and track shipments.</CardDescription>
              </CardContent>
              <CardContent className="pt-0">
                <Button variant="outline" className="w-full">View Orders</Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/account/settings">
            <Card className="h-full flex flex-col justify-between morphic-blur animate-fade-in delay-200 hover:shadow-lg transition-shadow duration-300 btn-hover-lift">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-bold">Settings</CardTitle>
                <Settings className="h-6 w-6 text-primary" />
              </CardHeader>
              <CardContent>
                <CardDescription>Manage your account preferences and security.</CardDescription>
              </CardContent>
              <CardContent className="pt-0">
                <Button variant="outline" className="w-full">Manage Settings</Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/account/addresses">
            <Card className="h-full flex flex-col justify-between morphic-blur animate-fade-in delay-300 hover:shadow-lg transition-shadow duration-300 btn-hover-lift">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-bold">Addresses</CardTitle>
                <MapPin className="h-6 w-6 text-primary" />
              </CardHeader>
              <CardContent>
                <CardDescription>Save and manage your shipping addresses.</CardDescription>
              </CardContent>
              <CardContent className="pt-0">
                <Button variant="outline" className="w-full">Manage Addresses</Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/account/payment-methods">
            <Card className="h-full flex flex-col justify-between morphic-blur animate-fade-in delay-400 hover:shadow-lg transition-shadow duration-300 btn-hover-lift">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-bold">Payment Methods</CardTitle>
                <CreditCard className="h-6 w-6 text-primary" />
              </CardHeader>
              <CardContent>
                <CardDescription>Add or update your payment methods.</CardDescription>
              </CardContent>
              <CardContent className="pt-0">
                <Button variant="outline" className="w-full">Manage Payments</Button>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Demo Login Buttons (for easy testing) */}
      <div className="mt-12 text-center space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Demo Login Options</h2>
        <p className="text-muted-foreground">Quickly switch between user roles for testing.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button onClick={demoLogin} className="btn-hover-lift">Login as Customer</Button>
          <Button onClick={demoAdminLogin} variant="secondary" className="btn-hover-lift">Login as Admin</Button>
        </div>
      </div>
    </div>
  )
}
