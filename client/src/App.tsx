import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { LoginForm } from "@/components/LoginForm";
import { AdminDashboard } from "@/components/AdminDashboard";
import { PatientPortal } from "@/components/PatientPortal";
import { Navigation } from "@/components/Navigation";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { PatientEnrollment } from "@/components/PatientEnrollment";
import { PatientTracking } from "@/components/PatientTracking";
import { PatientSearch } from "@/components/PatientSearch";
import NotFound from "@/pages/not-found";

type UserRole = "admin" | "patient" | null;

function Router({ role, userName }: { role: UserRole; userName?: string }) {
  return (
    <Switch>
      <Route path="/" component={() => 
        role === "admin" ? (
          <AdminDashboard userName={userName} />
        ) : (
          <PatientPortal onBookAppointment={() => window.location.href = "/appointments"} />
        )
      } />
      <Route path="/appointments" component={() => 
        <AppointmentBooking 
          patientMode={role === "patient"}
          onComplete={(booking) => console.log('Appointment completed:', booking)}
        />
      } />
      <Route path="/appointments-admin" component={() => 
        <AppointmentBooking 
          patientMode={false}
          onComplete={(booking) => console.log('Appointment completed:', booking)}
        />
      } />
      <Route path="/enrollment" component={() => 
        <PatientEnrollment 
          onComplete={(enrollment) => console.log('Enrollment completed:', enrollment)}
        />
      } />
      <Route path="/tracking" component={() => 
        <PatientTracking realTimeMode={true} />
      } />
      <Route path="/search" component={() => 
        <PatientSearch 
          onPatientSelect={(patient) => console.log('Selected patient:', patient)}
        />
      } />
      <Route path="/profile" component={() => 
        <div className="pt-16 min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Patient Profile</h1>
            <p className="text-muted-foreground">Profile management coming soon...</p>
          </div>
        </div>
      } />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const [user, setUser] = useState<{ role: UserRole; userName?: string }>({ 
    role: null, 
    userName: undefined 
  });

  const handleLogin = (role: UserRole, credentials: { username: string; password: string }) => {
    console.log('Login successful:', { role, credentials });
    setUser({ 
      role, 
      userName: credentials.username === 'admin' ? 'Dr. Admin User' : 'Patient User'
    });
  };

  const handleLogout = () => {
    console.log('Logout');
    setUser({ role: null, userName: undefined });
  };

  // Show login if not authenticated
  if (!user.role) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <LoginForm onLogin={handleLogin} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  // Show main application
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Navigation 
            role={user.role}
            userName={user.userName}
            onLogout={handleLogout}
          />
          <Router role={user.role} userName={user.userName} />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
