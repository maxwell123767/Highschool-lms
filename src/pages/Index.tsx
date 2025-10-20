import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { getUserProfile } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { GraduationCap, BookOpen, Users, Award } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      const profile = await getUserProfile(session.user.id);
      if (profile && profile.status === 'approved') {
        navigate(`/${profile.role}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-student-secondary via-background to-teacher-secondary">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-student-primary flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-student-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">High School LMS</h1>
          </div>
          <Button onClick={() => navigate('/auth')}>
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-student-primary to-teacher-primary bg-clip-text text-transparent">
          Welcome to High School LMS
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A comprehensive learning management system designed for students, teachers, and administrators 
          to collaborate and excel together.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={() => navigate('/auth')}>
            Get Started
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/auth')}>
            Learn More
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center p-6 rounded-xl bg-card shadow-md">
            <div className="h-16 w-16 rounded-full bg-admin-secondary mx-auto mb-4 flex items-center justify-center">
              <Users className="h-8 w-8 text-admin-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">User Management</h3>
            <p className="text-muted-foreground">
              Secure registration and approval system for students, teachers, and administrators.
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-card shadow-md">
            <div className="h-16 w-16 rounded-full bg-teacher-secondary mx-auto mb-4 flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-teacher-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Subject Management</h3>
            <p className="text-muted-foreground">
              Create and organize subjects with assigned teachers across all form levels.
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-card shadow-md">
            <div className="h-16 w-16 rounded-full bg-student-secondary mx-auto mb-4 flex items-center justify-center">
              <Award className="h-8 w-8 text-student-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
            <p className="text-muted-foreground">
              Monitor student performance with comprehensive grading and feedback systems.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20 py-8 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 High School LMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
