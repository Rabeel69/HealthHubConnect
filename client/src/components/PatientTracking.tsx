import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  User,
  Clock,
  Activity,
  Search,
  Filter,
  RefreshCw,
  Navigation,
  AlertCircle,
  CheckCircle,
  Timer,
  Calendar,
  Phone,
  Stethoscope,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PatientStatus = "checked-in" | "waiting" | "in-consultation" | "procedure" | "discharged" | "emergency";

interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  status: PatientStatus;
  location: string;
  checkInTime: string;
  appointmentTime?: string;
  doctor: string;
  department: string;
  priority: "routine" | "urgent" | "emergency";
  waitTime: number; // in minutes
  estimatedTime?: number; // estimated completion time in minutes
}

interface PatientTrackingProps {
  realTimeMode?: boolean;
}

export function PatientTracking({ realTimeMode = true }: PatientTrackingProps) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data - todo: remove mock functionality
  const mockPatients: Patient[] = [
    {
      id: "P001847",
      name: "Sarah Johnson",
      age: 34,
      phone: "(03) 9876 5432",
      status: "in-consultation",
      location: "Cardiology Room 3",
      checkInTime: "09:15",
      appointmentTime: "09:30",
      doctor: "Dr. Emily Carter",
      department: "Cardiology",
      priority: "routine",
      waitTime: 45,
      estimatedTime: 15,
    },
    {
      id: "P001848",
      name: "Michael Chen",
      age: 67,
      phone: "(03) 9876 5433",
      status: "waiting",
      location: "Waiting Area B",
      checkInTime: "10:00",
      appointmentTime: "10:15",
      doctor: "Dr. James Wilson",
      department: "Neurology",
      priority: "urgent",
      waitTime: 20,
      estimatedTime: 25,
    },
    {
      id: "P001849",
      name: "Emma Davis",
      age: 28,
      phone: "(03) 9876 5434",
      status: "emergency",
      location: "Emergency Room 1",
      checkInTime: "10:45",
      doctor: "Dr. Emergency Staff",
      department: "Emergency",
      priority: "emergency",
      waitTime: 5,
    },
    {
      id: "P001850",
      name: "James Wilson",
      age: 45,
      phone: "(03) 9876 5435",
      status: "checked-in",
      location: "Reception",
      checkInTime: "11:00",
      appointmentTime: "11:15",
      doctor: "Dr. Michael Chen",
      department: "Orthopedics",
      priority: "routine",
      waitTime: 10,
      estimatedTime: 35,
    },
    {
      id: "P001851",
      name: "Lisa Brown",
      age: 52,
      phone: "(03) 9876 5436",
      status: "procedure",
      location: "Surgery Suite 2",
      checkInTime: "08:30",
      appointmentTime: "09:00",
      doctor: "Dr. Patricia Lee",
      department: "General Surgery",
      priority: "urgent",
      waitTime: 120,
      estimatedTime: 60,
    },
    {
      id: "P001852",
      name: "Robert White",
      age: 71,
      phone: "(03) 9876 5437",
      status: "discharged",
      location: "Discharge Lounge",
      checkInTime: "07:45",
      appointmentTime: "08:00",
      doctor: "Dr. Sarah Johnson",
      department: "Pediatrics",
      priority: "routine",
      waitTime: 180,
    },
  ];

  useEffect(() => {
    // Initialize with mock data
    setPatients(mockPatients);
    setFilteredPatients(mockPatients);

    if (realTimeMode) {
      // Simulate real-time updates
      const interval = setInterval(() => {
        setPatients(prevPatients => {
          const updated = prevPatients.map(patient => ({
            ...patient,
            waitTime: patient.waitTime + 1,
            estimatedTime: patient.estimatedTime ? Math.max(0, patient.estimatedTime - 1) : undefined,
          }));
          return updated;
        });
        setLastUpdated(new Date());
      }, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [realTimeMode]);

  useEffect(() => {
    let filtered = patients;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.doctor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter(patient => patient.status === statusFilter);
    }

    // Filter by department
    if (departmentFilter !== "all") {
      filtered = filtered.filter(patient => 
        patient.department.toLowerCase() === departmentFilter.toLowerCase()
      );
    }

    setFilteredPatients(filtered);
  }, [patients, searchTerm, statusFilter, departmentFilter]);

  const getStatusColor = (status: PatientStatus) => {
    switch (status) {
      case "emergency": return "bg-destructive text-destructive-foreground";
      case "in-consultation": return "bg-primary text-primary-foreground";
      case "procedure": return "bg-warning text-warning-foreground";
      case "waiting": return "bg-info text-info-foreground";
      case "checked-in": return "bg-muted text-muted-foreground";
      case "discharged": return "bg-success text-success-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: PatientStatus) => {
    switch (status) {
      case "emergency": return AlertCircle;
      case "in-consultation": return Stethoscope;
      case "procedure": return Activity;
      case "waiting": return Clock;
      case "checked-in": return CheckCircle;
      case "discharged": return CheckCircle;
      default: return Clock;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "emergency": return "text-destructive";
      case "urgent": return "text-warning";
      case "routine": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const updatePatientStatus = (patientId: string, newStatus: PatientStatus, newLocation?: string) => {
    setPatients(prevPatients => 
      prevPatients.map(patient => 
        patient.id === patientId 
          ? { ...patient, status: newStatus, location: newLocation || patient.location }
          : patient
      )
    );
    console.log(`Updated patient ${patientId} status to ${newStatus}`);
  };

  const refreshData = () => {
    console.log('Refreshing patient data...');
    setLastUpdated(new Date());
    // In a real app, this would fetch fresh data from the server
  };

  const departments = Array.from(new Set(patients.map(p => p.department)));
  const statusCounts = {
    total: patients.length,
    emergency: patients.filter(p => p.status === "emergency").length,
    waiting: patients.filter(p => p.status === "waiting").length,
    "in-consultation": patients.filter(p => p.status === "in-consultation").length,
    procedure: patients.filter(p => p.status === "procedure").length,
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" />
              Patient Tracking
            </h1>
            <p className="text-muted-foreground">
              Real-time patient location and status monitoring
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-muted-foreground">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={refreshData}
              data-testid="refresh-data"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-foreground">{statusCounts.total}</div>
              <div className="text-sm text-muted-foreground">Total Patients</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-destructive">{statusCounts.emergency}</div>
              <div className="text-sm text-muted-foreground">Emergency</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-info">{statusCounts.waiting}</div>
              <div className="text-sm text-muted-foreground">Waiting</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{statusCounts["in-consultation"]}</div>
              <div className="text-sm text-muted-foreground">In Consultation</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-warning">{statusCounts.procedure}</div>
              <div className="text-sm text-muted-foreground">In Procedure</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-48">
                <Label htmlFor="search">Search Patients</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search by name, ID, or doctor..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-patients"
                  />
                </div>
              </div>
              <div className="min-w-40">
                <Label>Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger data-testid="filter-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="waiting">Waiting</SelectItem>
                    <SelectItem value="in-consultation">In Consultation</SelectItem>
                    <SelectItem value="procedure">Procedure</SelectItem>
                    <SelectItem value="checked-in">Checked In</SelectItem>
                    <SelectItem value="discharged">Discharged</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="min-w-40">
                <Label>Department</Label>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger data-testid="filter-department">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept.toLowerCase()}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button variant="ghost" size="sm" onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setDepartmentFilter("all");
              }}>
                <Filter className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Patient List */}
        <div className="grid gap-4">
          {filteredPatients.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-muted rounded-full mx-auto mb-4">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">No patients found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredPatients.map((patient) => {
              const StatusIcon = getStatusIcon(patient.status);
              return (
                <Card 
                  key={patient.id} 
                  className={cn(
                    "hover-elevate transition-all duration-300 cursor-pointer",
                    patient.priority === "emergency" && "border-destructive/50 bg-destructive/5",
                    selectedPatient?.id === patient.id && "ring-2 ring-primary ring-offset-2"
                  )}
                  onClick={() => setSelectedPatient(selectedPatient?.id === patient.id ? null : patient)}
                  data-testid={`patient-card-${patient.id}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        {/* Patient Info */}
                        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-full">
                          <User className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-foreground">{patient.name}</h3>
                            <Badge variant="outline" className="text-xs">
                              {patient.id}
                            </Badge>
                            <Badge 
                              className={cn(
                                "text-xs",
                                getPriorityColor(patient.priority)
                              )}
                              variant="secondary"
                            >
                              {patient.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Age {patient.age} • {patient.doctor} • {patient.department}
                          </p>
                        </div>
                      </div>

                      {/* Status & Location */}
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm font-medium text-foreground">
                              {patient.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              Wait: {patient.waitTime}m
                              {patient.estimatedTime && ` • ETA: ${patient.estimatedTime}m`}
                            </span>
                          </div>
                        </div>
                        
                        <Badge 
                          className={cn(
                            "flex items-center gap-1",
                            getStatusColor(patient.status)
                          )}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {patient.status.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {selectedPatient?.id === patient.id && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Appointment Details</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Check-in:</span>
                                <span>{patient.checkInTime}</span>
                              </div>
                              {patient.appointmentTime && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Scheduled:</span>
                                  <span>{patient.appointmentTime}</span>
                                </div>
                              )}
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Doctor:</span>
                                <span>{patient.doctor}</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Contact Information</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2">
                                <Phone className="h-3 w-3 text-muted-foreground" />
                                <span>{patient.phone}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-3 w-3 text-muted-foreground" />
                                <span>Age {patient.age}</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Quick Actions</h4>
                            <div className="flex flex-wrap gap-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updatePatientStatus(patient.id, "in-consultation", "Consultation Room")}
                                disabled={patient.status === "in-consultation"}
                                data-testid={`start-consultation-${patient.id}`}
                              >
                                Start Consultation
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updatePatientStatus(patient.id, "discharged", "Discharge Lounge")}
                                disabled={patient.status === "discharged"}
                                data-testid={`discharge-${patient.id}`}
                              >
                                Discharge
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}