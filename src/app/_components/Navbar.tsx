"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, TrendingUp } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const handleDashboard = () => {
    router.push("/dashboard")
    console.log("Navigate to dashboard or login");
  };

  const handleGetStarted = () => {
    router.push("/auth/register")
    console.log("Navigate to register");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 navbar-blur border-b border-border/50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-heading text-foreground">
              SpendSmart
            </span>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={handleDashboard}
              className="hidden sm:inline-flex"
            >
              Dashboard
            </Button>
            <Button 
              onClick={handleGetStarted}
              className="btn-primary text-primary-foreground border-0"
            >
              Get Started
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="ml-2"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
