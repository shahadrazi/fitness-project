import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Flame, TrendingUp, Clock, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    totalMinutes: 0,
    weeklyWorkouts: 0,
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      
      // Fetch user stats
      const { data: workouts } = await supabase
        .from("user_workouts")
        .select("*")
        .eq("user_id", session.user.id);

      if (workouts) {
        const totalCalories = workouts.reduce((sum, w) => sum + (w.calories_burned || 0), 0);
        const totalMinutes = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
        
        // Calculate weekly workouts
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const weeklyWorkouts = workouts.filter(w => new Date(w.completed_at) > oneWeekAgo).length;

        setStats({
          totalWorkouts: workouts.length,
          totalCalories,
          totalMinutes,
          weeklyWorkouts,
        });
      }
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">FitFlow</h1>
          <div className="flex items-center gap-4">
            <Link to="/workouts">
              <Button variant="outline">Workouts</Button>
            </Link>
            <Link to="/profile">
              <Button variant="outline">Profile</Button>
            </Link>
            <Button onClick={handleLogout} variant="ghost" size="icon">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.user_metadata?.full_name || 'Athlete'}!</h2>
          <p className="text-muted-foreground">Track your progress and stay motivated</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Activity className="w-8 h-8" />}
            title="Total Workouts"
            value={stats.totalWorkouts}
            color="text-primary"
          />
          <StatCard
            icon={<Flame className="w-8 h-8" />}
            title="Calories Burned"
            value={stats.totalCalories}
            color="text-secondary"
          />
          <StatCard
            icon={<Clock className="w-8 h-8" />}
            title="Minutes Trained"
            value={stats.totalMinutes}
            color="text-accent"
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="This Week"
            value={stats.weeklyWorkouts}
            color="text-primary"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/workouts">
                <Button className="w-full" size="lg">
                  Browse Workouts
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline" className="w-full" size="lg">
                  View Profile
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-hero text-primary-foreground">
            <CardHeader>
              <CardTitle>Today's Motivation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-medium">
                "The only bad workout is the one that didn't happen."
              </p>
              <p className="text-sm mt-2 opacity-90">Keep pushing forward! 💪</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }: { icon: React.ReactNode; title: string; value: number; color: string }) => {
  return (
    <Card className="shadow-card hover:shadow-glow transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
          <div className={color}>{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Dashboard;
