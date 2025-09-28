import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    type: "up" | "down" | "neutral";
  };
  variant?: "primary" | "success" | "warning" | "destructive" | "info";
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  variant = "primary",
}: StatsCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex items-center justify-center w-12 h-12 rounded-full text-white",
              {
                "bg-primary": variant === "primary",
                "bg-success": variant === "success",
                "bg-warning": variant === "warning",
                "bg-destructive": variant === "destructive",
                "bg-info": variant === "info",
              }
            )}
          >
            <Icon className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <div className="text-2xl font-bold text-foreground">{value}</div>
            <div className="text-sm text-muted-foreground">{title}</div>
            {trend && (
              <div
                className={cn("text-xs font-medium mt-1 flex items-center gap-1", {
                  "text-success": trend.type === "up",
                  "text-destructive": trend.type === "down",
                  "text-warning": trend.type === "neutral",
                })}
              >
                <span>{trend.value}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}