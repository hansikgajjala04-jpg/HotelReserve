import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Calendar, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import heroImage from '@assets/generated_images/Elegant_hotel_restaurant_interior_5c97a066.png';
import { useAuth } from "@/lib/auth";

export default function Home() {
  const { user, logout } = useAuth();
  const features = [
    {
      icon: Calendar,
      title: "Easy Booking",
      description: "Reserve your table in just a few clicks with our intuitive booking system."
    },
    {
      icon: Clock,
      title: "Instant Confirmation",
      description: "Get immediate confirmation of your reservation via email."
    },
    {
      icon: ShieldCheck,
      title: "Secure & Reliable",
      description: "Your data is protected with industry-standard security measures."
    }
  ];

  const steps = [
    {
      number: 1,
      title: "Create Account",
      description: "Sign up with your email in seconds"
    },
    {
      number: 2,
      title: "Choose Date & Time",
      description: "Select your preferred dining time"
    },
    {
      number: 3,
      title: "Confirm Booking",
      description: "Receive instant confirmation"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        isLoggedIn={!!user}
        isAdmin={user?.role === "admin"}
        userName={user?.name || user?.username}
        onLogout={logout}
      />

      <div className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
            Experience Fine Dining
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Reserve your table at Royal Plaza Hotel's elegant restaurant and enjoy an unforgettable culinary experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-primary/90 backdrop-blur-sm border border-primary-border hover-elevate active-elevate-2" data-testid="button-hero-signup">
                Book Your Table
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
                data-testid="button-hero-login"
              >
                Already Have Account
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-features-title">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We make table reservations simple, secure, and convenient
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, idx) => (
            <Card key={idx} className="border hover-elevate active-elevate-2 transition-all" data-testid={`card-feature-${idx}`}>
              <CardContent className="p-6">
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-steps-title">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to reserve your table
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center" data-testid={`step-${idx}`}>
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center py-20 bg-accent/30 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-cta-title">
            Ready to Book Your Table?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Join hundreds of satisfied diners and experience exceptional service
          </p>
          <Link href="/signup">
            <Button size="lg" data-testid="button-cta-signup">
              Get Started Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      <footer className="border-t mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Royal Plaza Hotel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
