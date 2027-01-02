"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Loader2 } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import FadeIn from "@/components/FadeIn";
import { cn } from "@/lib/utils";

const Schedule = () => {
  const [searchParams] = useSearchParams();
  const appointmentType = searchParams.get('type');
  const [isLoading, setIsLoading] = React.useState(true);

  const isCalCom = appointmentType !== 'free-access';

  // Acuity's helper script is only needed by the Acuity (free access) calendar.
  React.useEffect(() => {
    if (isCalCom) return;
    const script = document.createElement('script');
    script.src = 'https://embed.acuityscheduling.com/js/embed.js';
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, [isCalCom]);

  // Get the appropriate iframe URL based on the appointment type
  const getIframeUrl = () => {
    switch(appointmentType) {
      case 'community-discounted':
      case 'full-fee':
      default:
        return "https://cal.com/danielebuatti/fnh-neuro?embed=true";
      case 'free-access':
        return "https://app.acuityscheduling.com/schedule.php?owner=22925011&appointmentType=86951880";
    }
  };

  // Get the session description based on the appointment type
  const getSessionDescription = () => {
    switch(appointmentType) {
      case 'free-access':
        return {
          title: "Community: Fully Subsidised Access",
          description: "1 hour. Integrity & Access Initiative. A fully subsidised session for those who would otherwise not be able to access this clinical work."
        };
      default:
        return {
          title: "FNH Neuro-Health Assessment",
          description: "1 hour @ A$95.00. New client rate focusing on neurological pathways, cranial nerves, and primitive reflex integration."
        };
    }
  };

  const { title, description } = getSessionDescription();

  return (
    <div className="bg-dyad-background-soft min-h-screen text-dyad-dark">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-dyad-background-soft/95 backdrop-blur-sm border-b border-dyad-soft/30">
        <nav className="container mx-auto px-6 py-4 max-w-6xl flex justify-between items-center">
          <Link to="/book-session" aria-label="Back to Session Options" className="flex items-center text-dyad-accent hover:text-dyad-dark transition-colors">
            <ArrowLeft className="h-5 w-5 md:mr-2" />
            <span className="hidden md:inline">Back to Session Options</span>
          </Link>
          <Link to="/" className="text-xl md:text-2xl font-serif tracking-wider text-dyad-dark font-bold hover:text-dyad-accent transition-colors">
            ✦ Resonance Kinesiology
          </Link>
          <div className="w-5 md:w-12" aria-hidden="true" />
        </nav>
      </header>

      {/* Schedule Section */}
      <main>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <FadeIn>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-serif text-dyad-dark mb-4">Book Your Session</h1>
              <h2 className="text-2xl md:text-3xl font-serif text-dyad-accent mb-4">{title}</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {description}
              </p>
            </div>
          </FadeIn>

          {/* Scheduling Embed */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative min-h-[600px]">
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10">
                <Loader2 className="h-10 w-10 text-dyad-accent animate-spin mb-4" />
                <p className="text-slate-500 font-serif italic">Loading booking calendar...</p>
              </div>
            )}
            
            {/* Iframe container - Conditional styling for Cal.com vs Acuity */}
            <div className={cn(
              "relative overflow-hidden",
              isCalCom ? "h-[700px]" : "acuity-iframe-container h-[1000px]"
            )}>
              <iframe
                title="Booking calendar"
                src={getIframeUrl()}
                width="100%"
                height={isCalCom ? "700" : "1550"} 
                frameBorder="0"
                allow="payment"
                onLoad={() => setIsLoading(false)}
                className={cn(
                  "w-full",
                  !isCalCom && "absolute top-[-400px] left-0"
                )}
                style={{ transform: 'scale(1.0)' }}
              ></iframe>
            </div>
          </div>

          {/* Help Section */}
          <FadeIn delay={0.4}>
            <div className="mt-16 text-center">
              <h3 className="text-2xl font-serif text-dyad-dark mb-6">Need Help Booking?</h3>
              <p className="text-lg text-gray-700 mb-4 max-w-2xl mx-auto">
                If you have any questions about which session type is right for you or need assistance with booking, please don't hesitate to reach out.
              </p>
              <a href="mailto:daniele.kinesiology@gmail.com" className="inline-flex items-center text-dyad-accent hover:text-dyad-dark transition-colors font-semibold">
                <Mail className="h-5 w-5 mr-2" />
                daniele.kinesiology@gmail.com
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-dyad-accent text-white py-16 mt-24">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="text-xl mb-8 opacity-90">
            I look forward to working with you.
          </p>
          <Link to="/book-session" className="text-dyad-background-soft hover:text-dyad-soft transition-colors font-semibold">
            ← Back to Session Options
          </Link>
          <div className="mt-12 text-sm opacity-90">
            <p>© {new Date().getFullYear()} Resonance Kinesiology. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Schedule;