import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Flame, TrendingUp, ArrowLeft, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import hiitImage from "@/assets/hiit-workout.jpg";
import yogaImage from "@/assets/yoga-workout.jpg";
import strengthImage from "@/assets/strength-workout.jpg";

const categoryImages: Record<string, string> = {
  "HIIT": hiitImage,
  "Yoga": yogaImage,
  "Strength": strengthImage,
};

const WorkoutDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [workout, setWorkout] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    getUser();

    const fetchWorkout = async () => {
      const { data, error } = await supabase
        .from("workouts")
        .select("*")
        .eq("id", id)
        .single();

      if (!error && data) {
        setWorkout(data);
      }
    };

    fetchWorkout();
  }, [id]);

  const handleCompleteWorkout = async () => {
    if (!user) {
      navigate("/auth");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("user_workouts")
        .insert({
          user_id: user.id,
          workout_id: workout.id,
          duration: workout.duration,
          calories_burned: workout.calories,
        });

      if (error) throw error;

      toast({
        title: "Workout completed! 🎉",
        description: `Great job! You burned ${workout.calories} calories.`,
      });

      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case "beginner": return "bg-accent text-accent-foreground";
      case "intermediate": return "bg-primary text-primary-foreground";
      case "advanced": return "bg-secondary text-secondary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  if (!workout) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link to="/workouts">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">FitFlow</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div 
          className="h-96 rounded-xl bg-cover bg-center mb-8 shadow-glow"
          style={{ 
            backgroundImage: `url(${categoryImages[workout.category] || hiitImage})` 
          }}
        />

        <div className="mb-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-4xl font-bold">{workout.name}</h2>
            <Badge className={getDifficultyColor(workout.difficulty)}>
              {workout.difficulty}
            </Badge>
          </div>
          <p className="text-lg text-muted-foreground">{workout.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6 flex items-center gap-4">
              <Clock className="w-8 h-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-2xl font-bold">{workout.duration} min</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6 flex items-center gap-4">
              <Flame className="w-8 h-8 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">Calories</p>
                <p className="text-2xl font-bold">{workout.calories} cal</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6 flex items-center gap-4">
              <TrendingUp className="w-8 h-8 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="text-2xl font-bold">{workout.category}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-card mb-8">
          <CardHeader>
            <CardTitle>What You'll Do</CardTitle>
            <CardDescription>This workout includes a variety of exercises designed to challenge you</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-accent" />
                Warm-up exercises to prepare your body
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-accent" />
                Main workout with {workout.category.toLowerCase()} exercises
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-5 h-5 text-accent" />
                Cool-down stretches for recovery
              </li>
            </ul>
          </CardContent>
        </Card>

        <Button 
          onClick={handleCompleteWorkout} 
          className="w-full" 
          size="lg"
          disabled={loading}
        >
          {loading ? "Saving..." : "Mark as Complete"}
        </Button>
      </main>
    </div>
  );
};

export default WorkoutDetail;
