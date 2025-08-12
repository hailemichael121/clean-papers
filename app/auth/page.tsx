"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MorphicCard } from "@/components/morphic-card";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Lock,
  LogIn,
  UserPlus,
  Shield,
} from "lucide-react";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();
  const { login, register, isLoading, demoLogin, adminLogin } = useAuth();
  const { toast } = useToast();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (showAdminLogin) {
      const success = await adminLogin(formData.email, formData.password);
      if (success) {
        toast({
          title: "Admin Access Granted",
          description: "You have logged in as an administrator.",
        });
        // Redirect to admin dashboard after a slight delay
        setTimeout(() => router.push("/admin"), 1500);
      } else {
        toast({
          title: "Admin Login Failed",
          description: "Invalid admin credentials.",
          variant: "destructive",
        });
      }
      return;
    }

    if (isLogin) {
      const success = await login(formData.email, formData.password);
      if (success) {
        toast({
          title: "Welcome back!",
          description: "You have been logged in successfully.",
        });
        // Redirect to account page after a slight delay
        setTimeout(() => router.push("/account"), 1500);
      } else {
        toast({
          title: "Login Failed",
          description:
            "Invalid credentials. Try 'user' and 'password' for demo.",
          variant: "destructive",
        });
      }
    } else {
      if (formData.password !== formData.confirmPassword) {
        toast({
          title: "Password Mismatch",
          description: "Passwords do not match.",
          variant: "destructive",
        });
        return;
      }

      const success = await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      if (success) {
        toast({
          title: "Account Created!",
          description: "Your account has been created successfully.",
        });
        // Redirect to account page after a slight delay
        setTimeout(() => router.push("/account"), 1500);
      } else {
        toast({
          title: "Registration Failed",
          description: "Please try again.",
          variant: "destructive",
        });
      }
    }
  };
  const handleDemoLogin = () => {
    demoLogin();
    toast({
      title: "Demo Mode Activated",
      description: "You're now signed in as a demo user.",
    });
    router.push("/account");
  };

  const handleTitleClick = useCallback(() => {
    let lastClickTime = 0;
    let clickCount = 0;

    return () => {
      const now = Date.now();
      if (!lastClickTime || now - lastClickTime > 300) {
        clickCount = 1;
      } else {
        clickCount++;
      }
      lastClickTime = now;

      if (clickCount === 3) {
        setShowAdminLogin(true);
        setIsLogin(true);
        toast({
          title: "Admin Login Activated",
          description: "Enter admin credentials",
        });
      }
    };
  }, []);

  const resetToUserLogin = () => {
    setShowAdminLogin(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-bold text-foreground mb-2 cursor-pointer"
            onClick={handleTitleClick()}
          >
            {showAdminLogin
              ? "Admin Login"
              : isLogin
              ? "Welcome Back"
              : "Create Account"}
          </h1>
          <p className="text-muted-foreground">
            {showAdminLogin
              ? "Enter administrator credentials"
              : isLogin
              ? "Sign in to your Clean Papers account"
              : "Join Clean Papers for better printing supplies"}
          </p>
        </div>

        <MorphicCard className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && !showAdminLogin && (
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Full Name
                </Label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={!isLogin}
                    className="pl-10"
                    placeholder="Your full name"
                  />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="email" className="text-foreground">
                {showAdminLogin ? "Admin Email" : "Email / Username"}
              </Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="pl-10"
                  placeholder={
                    showAdminLogin
                      ? "admin@cleanpapers.et"
                      : isLogin
                      ? "user (demo)"
                      : "your.email@example.com"
                  }
                />
              </div>
            </div>

            {!isLogin && !showAdminLogin && (
              <div>
                <Label htmlFor="phone" className="text-foreground">
                  Phone Number
                </Label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required={!isLogin}
                    className="pl-10"
                    placeholder="+251 9XX XXX XXX"
                  />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="password" className="text-foreground">
                Password
              </Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="pl-10 pr-10"
                  placeholder={
                    showAdminLogin
                      ? "admin password"
                      : isLogin
                      ? "password (demo)"
                      : "Create a strong password"
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            {!isLogin && !showAdminLogin && (
              <div>
                <Label htmlFor="confirmPassword" className="text-foreground">
                  Confirm Password
                </Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required={!isLogin}
                    className="pl-10"
                    placeholder="Confirm your password"
                  />
                </div>
              </div>
            )}

            {showAdminLogin && (
              <div className="flex items-center justify-center gap-2 text-sm text-yellow-600 mb-4">
                <Shield className="h-4 w-4" />
                <span>Administrator Access</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={isLoading}
            >
              {isLoading ? (
                "Processing..."
              ) : showAdminLogin ? (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Authenticate Admin
                </>
              ) : isLogin ? (
                <>
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Create Account
                </>
              )}
            </Button>
          </form>

          {showAdminLogin ? (
            <div className="mt-4 text-center">
              <Button
                variant="link"
                className="text-muted-foreground"
                onClick={resetToUserLogin}
              >
                ← Back to User Login
              </Button>
            </div>
          ) : (
            <>
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}
                  <Button
                    variant="link"
                    className="p-0 ml-1 text-primary"
                    onClick={() => setIsLogin(!isLogin)}
                  >
                    {isLogin ? "Sign up" : "Sign in"}
                  </Button>
                </p>
              </div>

              {isLogin && (
                <div className="mt-6">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleDemoLogin}
                    disabled={isLoading}
                  >
                    Try Demo Account
                  </Button>
                </div>
              )}
            </>
          )}
        </MorphicCard>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
