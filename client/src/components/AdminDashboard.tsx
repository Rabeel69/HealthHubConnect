import { useState, useEffect } from "react";
import { StatsCard } from "./StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Calendar,
  Clock,
  Activity,
  UserPlus,
  CalendarPlus,
  MapPin,
  Search,
  History,
  Bell,
  AlertCircle,
  CheckCircle,
  FileText,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminDashboardProps {
  userName?: string;
}

export function AdminDashboard({ userName = "Admin" }: AdminDashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data - todo: remove mock functionality
  const stats = [
    {
      title: "Total Patients",
      value: "1,847",
      icon: Users,
      trend: { value: "+12% this month", type: "up" as const },
      variant: "primary" as const,
    },
    {
      title: "Today's Appointments",
      value: "67",
      icon: Calendar,
      trend: { value: "+5 today", type: "up" as const },
      variant: "success" as const,
    },
    {
      title: "Pending Check-ins",
      value: "23",
      icon: Clock,
      trend: { value: "-3 waiting", type: "down" as const },
      variant: "warning" as const,
    },
    {
      title: "System Uptime",
      value: "99.9%",
      icon: Activity,
      trend: { value: "All systems operational", type: "neutral" as const },
      variant: "info" as const,
    },
  ];

  const quickActions = [
    {
      title: "Enroll New Patient",
      description: "Register a new patient in the system with complete medical profile",
      icon: UserPlus,
      badge: "15 today",
      onClick: () => console.log("Navigate to enrollment"),
    },
    {
      title: "Manage Appointments",
      description: "Schedule, modify, or cancel patient appointments",
      icon: CalendarPlus,
      badge: "8 pending",
      onClick: () => console.log("Navigate to appointments"),
    },
    {
      title: "Patient Tracking",
      description: "Monitor patient locations and check-in status in real-time",
      icon: MapPin,
      badge: "12 active",
      onClick: () => console.log("Navigate to tracking"),
    },
    {
      title: "Patient Search",
      description: "Find patient records and medical history quickly",
      icon: Search,
      badge: "240 searches",
      onClick: () => console.log("Navigate to search"),
    },
  ];

  const recentActivity = [
    {
      type: "success",
      icon: UserPlus,
      title: "Sarah Johnson enrolled as new patient",
      subtitle: "2 minutes ago • Patient ID: P1847",
    },
    {
      type: "info",
      icon: Calendar,
      title: "Dr. Smith completed appointment with Mike Davis",
      subtitle: "15 minutes ago • Cardiology",
    },
    {
      type: "warning",
      icon: AlertCircle,
      title: "Emergency patient admitted - John Smith",
      subtitle: "30 minutes ago • ICU",
    },
    {
      type: "info",
      icon: FileText,
      title: "Lab results uploaded for Patient P1324",
      subtitle: "1 hour ago • Blood Test",
    },
    {
      type: "success",
      icon: CheckCircle,
      title: "System backup completed successfully",
      subtitle: "2 hours ago • Automated Process",
    },
  ];

  const systemAlerts = [
    {
      type: "destructive",
      icon: AlertCircle,
      title: "Server Performance",
      description: "High CPU usage detected on main server",
      status: "Requires immediate attention",
    },
    {
      type: "warning",
      icon: Clock,
      title: "Maintenance Window",
      description: "Scheduled maintenance tonight at 11:00 PM",
      status: "Plan accordingly",
    },
    {
      type: "info",
      icon: Bell,
      title: "System Update",
      description: "New features available in patient portal",
      status: "Update available",
    },
  ];

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 to-info/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, <span className="text-primary">{userName}</span>! 👋
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              Here's what's happening at Pakenham Hospital today
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{currentTime.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Logged in as: <strong>Administrator</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Zap className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                className="cursor-pointer hover-elevate transition-all duration-300 hover:shadow-lg"
                onClick={action.onClick}
                data-testid={`quick-action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-lg">
                      <action.icon className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {action.badge}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{action.title}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
                <Button variant="ghost" size="sm" data-testid="view-all-activity">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-full text-white text-xs",
                        {
                          "bg-success": activity.type === "success",
                          "bg-info": activity.type === "info",
                          "bg-warning": activity.type === "warning",
                        }
                      )}
                    >
                      <activity.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Alerts */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  System Alerts
                </CardTitle>
                <Badge variant="destructive" className="text-xs">
                  3 New
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemAlerts.map((alert, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-full text-white text-xs",
                        {
                          "bg-destructive": alert.type === "destructive",
                          "bg-warning": alert.type === "warning",
                          "bg-info": alert.type === "info",
                        }
                      )}
                    >
                      <alert.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-foreground">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{alert.description}</p>
                      <p className="text-xs text-muted-foreground italic">{alert.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}