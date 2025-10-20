import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserProfile } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  BarChart3, 
  Bell, 
  LogOut,
  Users,
  GraduationCap
} from 'lucide-react';
import { toast } from 'sonner';

interface DashboardLayoutProps {
  children: ReactNode;
  profile: UserProfile;
}

export const DashboardLayout = ({ children, profile }: DashboardLayoutProps) => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error('Error signing out');
    } else {
      toast.success('Signed out successfully');
      navigate('/auth');
    }
  };

  const getRoleColor = () => {
    switch (profile.role) {
      case 'admin':
        return 'admin';
      case 'teacher':
        return 'teacher';
      case 'student':
        return 'student';
      default:
        return 'primary';
    }
  };

  const roleColor = getRoleColor();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: `/${profile.role}` },
    { icon: BookOpen, label: 'Subjects', path: `/${profile.role}/subjects` },
    { icon: FileText, label: 'Assignments', path: `/${profile.role}/assignments` },
    { icon: BarChart3, label: 'Grades', path: `/${profile.role}/grades` },
    { icon: Bell, label: 'Announcements', path: `/${profile.role}/announcements` },
  ];

  if (profile.role === 'admin') {
    navItems.splice(1, 0, { icon: Users, label: 'Users', path: '/admin/users' });
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className={`w-64 bg-${roleColor}-primary text-${roleColor}-primary-foreground flex flex-col`}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">School LMS</h1>
              <p className="text-xs opacity-80 capitalize">{profile.role} Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="mb-4 px-4 py-3 rounded-lg bg-white/10">
            <p className="text-sm font-medium">{profile.full_name}</p>
            <p className="text-xs opacity-80">{profile.email}</p>
            {profile.class_level && (
              <p className="text-xs opacity-80 mt-1 capitalize">
                {profile.class_level.replace('_', ' ')}
              </p>
            )}
          </div>
          <Button
            onClick={handleSignOut}
            variant="ghost"
            className="w-full justify-start hover:bg-white/10"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};
