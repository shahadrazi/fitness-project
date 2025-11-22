import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Flame, TrendingUp, LogOut, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import hiitImage from "@/assets/hiit-workout.jpg";
import yogaImage from "@/assets/yoga-workout.jpg";
import strengthImage from "@/assets/strength-workout.jpg";

interface Workout {
  id: string;
  name: string;
  description: string;
  category: string;
  duration: number;
  difficulty: string;
  calories: number;
  image_url: string;
}

const categoryImages: Record<string, string> = {
  "HIIT": hiitImage,
  "Yoga": yogaImage,
  "Strength": strengthImage,
};

const Workouts = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    getUser();

    const fetchWorkouts = async () => {
      const { data, error } = await supabase
        .from("workouts")
        .select("*")
        .order("name");

      if (!error && data) {
        setWorkouts(data);
      }
    };

    fetchWorkouts();
  }, []);

  const categories = ["All", ...new Set(workouts.map(w => w.category))];

  const filteredWorkouts = selectedCategory === "All" 
    ? workouts 
    : workouts.filter(w => w.category === selectedCategory);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner": return "bg-accent text-accent-foreground";
      case "intermediate": return "bg-primary text-primary-foreground";
      case "advanced": return "bg-secondary text-secondary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link to={user ? "/dashboard" : "/"}>
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">FitFlow</h1>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to="/dashboard">
                  <Button variant="outline">Dashboard</Button>
                </Link>
                <Link to="/profile">
                  <Button variant="outline">Profile</Button>
                </Link>
                <Button onClick={handleLogout} variant="ghost" size="icon">
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            ) : (
              <Link to="/auth">
                <Button>Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Workout Library</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkouts.map(workout => (
            <Card key={workout.id} className="shadow-card hover:shadow-glow transition-all duration-300 overflow-hidden">
              <div 
                className="h-48 bg-cover bg-center"
                style={{ 
                  backgroundImage: `url(${categoryImages[workout.category] || hiitImage})` 
                }}
              />
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle>{workout.name}</CardTitle>
                  <Badge className={getDifficultyColor(workout.difficulty)}>
                    {workout.difficulty}
                  </Badge>
                </div>
                <CardDescription>{workout.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {workout.duration} min
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    {workout.calories} cal
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {workout.category}
                  </div>
                </div>
                <Link to={`/workout/${workout.id}`}>
                  <Button className="w-full">View Details</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredWorkouts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No workouts found in this category</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Workouts;
