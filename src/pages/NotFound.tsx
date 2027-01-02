"use client";

import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex items-center justify-center bg-dyad-background-soft p-6">
      <div className="max-w-md w-full text-center">
        <FadeIn direction="down">
          <p className="text-9xl font-serif text-dyad-accent/40 mb-4" aria-hidden="true">404</p>
          <h1 className="text-4xl font-serif text-dyad-dark mb-6">Page Not Found</h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            The page you are looking for might have been moved, deleted, or never existed. Let's get you back to a place of resonance.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="w-full sm:w-auto bg-dyad-dark hover:bg-dyad-accent text-white rounded-full px-8 h-12 font-bold transition-all">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Return Home
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto border-dyad-dark/20 text-dyad-dark hover:bg-dyad-dark hover:text-white rounded-full px-8 h-12 font-bold transition-all"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
          </div>
        </FadeIn>
      </div>
    </main>
  );
};

export default NotFound;
