import { StatsCard } from '../StatsCard';
import { Users, Calendar, Clock, Activity } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <StatsCard
        title="Total Patients"
        value="1,847"
        icon={Users}
        trend={{ value: "+12% this month", type: "up" }}
        variant="primary"
      />
      <StatsCard
        title="Today's Appointments"
        value="67"
        icon={Calendar}
        trend={{ value: "+5 today", type: "up" }}
        variant="success"
      />
      <StatsCard
        title="Pending Check-ins"
        value="23"
        icon={Clock}
        trend={{ value: "-3 waiting", type: "down" }}
        variant="warning"
      />
      <StatsCard
        title="System Uptime"
        value="99.9%"
        icon={Activity}
        trend={{ value: "All systems operational", type: "neutral" }}
        variant="info"
      />
    </div>
  );
}