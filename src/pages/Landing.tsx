import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Dumbbell, Timer, TrendingUp, Users } from "lucide-react";
import heroImage from "@/assets/hero-fitness.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-primary/90" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black mb-6 text-primary-foreground drop-shadow-lg">
            FITFLOW
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 font-medium">
            Transform Your Body, Elevate Your Mind
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" className="text-lg px-8 py-6 bg-background text-foreground hover:bg-background/90 shadow-glow">
                Get Started
              </Button>
            </Link>
            <Link to="/workouts">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                Browse Workouts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Choose <span className="bg-gradient-hero bg-clip-text text-transparent">FitFlow</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Dumbbell className="w-12 h-12" />}
              title="Diverse Workouts"
              description="From HIIT to yoga, strength to cardio - find the perfect workout for you"
            />
            <FeatureCard
              icon={<Timer className="w-12 h-12" />}
              title="Track Progress"
              description="Monitor your fitness journey with detailed workout history and stats"
            />
            <FeatureCard
              icon={<TrendingUp className="w-12 h-12" />}
              title="Level Up"
              description="Progress from beginner to advanced with our adaptive difficulty system"
            />
            <FeatureCard
              icon={<Users className="w-12 h-12" />}
              title="Community"
              description="Join thousands of fitness enthusiasts on their transformation journey"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Join FitFlow today and take the first step towards a healthier, stronger you.
          </p>
          <Link to="/auth">
            <Button size="lg" className="text-lg px-8 py-6 bg-background text-foreground hover:bg-background/90">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => {
  return (
    <div className="p-6 rounded-xl bg-card shadow-card hover:shadow-glow transition-all duration-300 border border-border">
      <div className="mb-4 text-primary">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default Landing;
