import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Shield,
  UserX,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  Phone,
  Clock,
  Ambulance,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Role = "admin" | "patient" | null;

interface LoginFormProps {
  onLogin?: (role: Role, credentials: { username: string; password: string }) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    console.log(`Selected role: ${role}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    setLoading(true);
    console.log('Login attempt:', { role: selectedRole, username });
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin?.(selectedRole, { username, password });
    }, 1500);
  };

  const handleQuickLogin = (role: Role, defaultPassword: string) => {
    setSelectedRole(role);
    setUsername(role || "");
    setPassword(defaultPassword);
    console.log(`Quick login as ${role}`);
  };

  // Role Selection Step
  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-info/20 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full">
                <Heart className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">Pakenham Hospital</h1>
            </div>
            <p className="text-lg text-muted-foreground">Secure Access Portal</p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center text-xl">Select Access Type</CardTitle>
              <p className="text-center text-muted-foreground">
                Choose how you want to access the system
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card 
                  className="cursor-pointer hover-elevate transition-all duration-300 hover:shadow-lg border-2 hover:border-primary/50"
                  onClick={() => handleRoleSelect("admin")}
                  data-testid="role-admin"
                >
                  <CardContent className="p-6 text-center">
                    <div className="flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mx-auto mb-4">
                      <Shield className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Administrator</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Hospital staff and management access
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                      <li>• Patient Management</li>
                      <li>• Appointment Scheduling</li>
                      <li>• System Administration</li>
                      <li>• Reports & Analytics</li>
                    </ul>
                    <Badge variant="default">Staff Access</Badge>
                  </CardContent>
                </Card>

                <Card 
                  className="cursor-pointer hover-elevate transition-all duration-300 hover:shadow-lg border-2 hover:border-primary/50"
                  onClick={() => handleRoleSelect("patient")}
                  data-testid="role-patient"
                >
                  <CardContent className="p-6 text-center">
                    <div className="flex items-center justify-center w-16 h-16 bg-info text-info-foreground rounded-full mx-auto mb-4">
                      <UserX className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Patient</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Patient portal and self-service
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                      <li>• Book Appointments</li>
                      <li>• View Medical History</li>
                      <li>• Manage Profile</li>
                      <li>• 24/7 Access</li>
                    </ul>
                    <Badge variant="secondary">Patient Access</Badge>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <h4 className="text-sm font-medium mb-3">Quick Demo Access</h4>
                <div className="flex justify-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => handleQuickLogin("admin", "admin123")}
                    data-testid="quick-admin-login"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Admin Demo
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleQuickLogin("patient", "patient123")}
                    data-testid="quick-patient-login"
                  >
                    <UserX className="h-4 w-4 mr-2" />
                    Patient Demo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Section */}
          <Card className="max-w-md mx-auto mt-6 bg-destructive/5 border-destructive/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-destructive text-destructive-foreground rounded-full">
                  <Ambulance className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-destructive">Emergency?</h4>
                  <p className="text-sm text-destructive/80">Call (03) 9876 5432</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Login Form Step
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-info/20 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedRole(null)}
              data-testid="back-to-role-selection"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-md">
              {selectedRole === "admin" ? <Shield className="h-4 w-4" /> : <UserX className="h-4 w-4" />}
            </div>
          </div>
          <CardTitle>
            {selectedRole === "admin" ? "Administrator Login" : "Patient Login"}
          </CardTitle>
          <p className="text-muted-foreground">
            {selectedRole === "admin" 
              ? "Sign in to access hospital management system"
              : "Sign in to access your patient portal"
            }
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username or Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username or email"
                  className="pl-10"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  data-testid="input-username"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="pl-10 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  data-testid="input-password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowPassword(!showPassword)}
                  data-testid="toggle-password"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading || !username || !password}
              data-testid="login-submit"
            >
              {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Sign In
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              {selectedRole === "patient" ? (
                <>Don't have an account? <Button variant="ghost" className="p-0 h-auto text-primary underline-offset-4 hover:underline">Create Patient Account</Button></>
              ) : (
                "Admin accounts require authorization."
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}