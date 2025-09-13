"use client"
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3 } from "lucide-react";

const Hero = () => {
  const handleGetStarted = () => {
    // TODO: Navigate to register page
    console.log("Navigate to register");
  };

  const handleDashboard = () => {
    // TODO: Check authentication status and navigate accordingly
    console.log("Navigate to dashboard or login");
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 gradient-hero opacity-50 pointer-events-none" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Icon */}
          <div className="flex justify-center mb-8 fade-in">
            <div className="p-4 bg-primary/10 rounded-full">
              <BarChart3 className="h-16 w-16 text-primary" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-foreground leading-tight slide-up">
            Take Control of Your{" "}
            <span className="bg-gradient-to-r from-primary to-primary-secondary bg-clip-text text-transparent">
              Finances
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed slide-up-delay">
            Track your expenses, set budgets, and achieve your financial goals effortlessly with our premium expense tracking solution.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 fade-in-delay">
            <Button 
              onClick={handleGetStarted}
              size="lg"
              className="btn-primary text-primary-foreground border-0 px-8 py-6 text-lg group"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleDashboard}
              className="px-8 py-6 text-lg border-2 hover:bg-accent hover:text-accent-foreground"
            >
              Dashboard
            </Button>
          </div>

          {/* Stats or features could go here */}
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 fade-in-delay">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">10K+</div>
              <div className="text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">$2M+</div>
              <div className="text-muted-foreground">Money Tracked</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">99%</div>
              <div className="text-muted-foreground">User Satisfaction</div>
            </div>
          </div> */}
        </div>
      </div>
    </main>
  );
};

export default Hero;