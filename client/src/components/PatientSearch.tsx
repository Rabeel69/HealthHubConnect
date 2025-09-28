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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  FileText,
  Clock,
  AlertCircle,
  Eye,
  Edit,
  UserPlus,
  Stethoscope,
  Filter,
  Download,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  gender: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  postcode: string;
  emergencyContact: string;
  emergencyPhone: string;
  bloodType?: string;
  allergies?: string;
  medications?: string;
  lastVisit?: string;
  nextAppointment?: string;
  primaryDoctor?: string;
  department: string;
  status: "active" | "inactive" | "discharged";
  priority: "routine" | "urgent" | "critical";
}

interface PatientSearchProps {
  onPatientSelect?: (patient: Patient) => void;
}

export function PatientSearch({ onPatientSelect }: PatientSearchProps) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchBy, setSearchBy] = useState<string>("name");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Mock data - todo: remove mock functionality
  const mockPatients: Patient[] = [
    {
      id: "P001847",
      firstName: "Sarah",
      lastName: "Johnson",
      dateOfBirth: "1989-03-15",
      age: 34,
      gender: "female",
      phone: "(03) 9876 5432",
      email: "sarah.johnson@email.com",
      address: "123 Collins Street",
      city: "Melbourne",
      state: "VIC",
      postcode: "3000",
      emergencyContact: "John Johnson",
      emergencyPhone: "(03) 9876 5433",
      bloodType: "A+",
      allergies: "Penicillin, Shellfish",
      medications: "Lisinopril 10mg daily",
      lastVisit: "2024-01-15",
      nextAppointment: "2024-02-15",
      primaryDoctor: "Dr. Emily Carter",
      department: "Cardiology",
      status: "active",
      priority: "routine",
    },
    {
      id: "P001848",
      firstName: "Michael",
      lastName: "Chen",
      dateOfBirth: "1956-08-22",
      age: 67,
      gender: "male",
      phone: "(03) 9876 5434",
      email: "m.chen@email.com",
      address: "456 Bourke Street",
      city: "Melbourne",
      state: "VIC",
      postcode: "3001",
      emergencyContact: "Linda Chen",
      emergencyPhone: "(03) 9876 5435",
      bloodType: "O-",
      allergies: "None known",
      medications: "Metformin 500mg twice daily, Atorvastatin 20mg daily",
      lastVisit: "2024-01-10",
      nextAppointment: "2024-02-10",
      primaryDoctor: "Dr. James Wilson",
      department: "Neurology",
      status: "active",
      priority: "urgent",
    },
    {
      id: "P001849",
      firstName: "Emma",
      lastName: "Davis",
      dateOfBirth: "1995-12-08",
      age: 28,
      gender: "female",
      phone: "(03) 9876 5436",
      address: "789 Flinders Lane",
      city: "Melbourne",
      state: "VIC",
      postcode: "3000",
      emergencyContact: "Robert Davis",
      emergencyPhone: "(03) 9876 5437",
      bloodType: "B+",
      allergies: "Latex",
      medications: "None",
      lastVisit: "2024-01-20",
      primaryDoctor: "Dr. Sarah Johnson",
      department: "Emergency",
      status: "discharged",
      priority: "critical",
    },
    {
      id: "P001850",
      firstName: "James",
      lastName: "Wilson",
      dateOfBirth: "1978-05-30",
      age: 45,
      gender: "male",
      phone: "(03) 9876 5438",
      email: "james.wilson@email.com",
      address: "321 Queen Street",
      city: "Melbourne",
      state: "VIC",
      postcode: "3000",
      emergencyContact: "Mary Wilson",
      emergencyPhone: "(03) 9876 5439",
      bloodType: "AB+",
      medications: "Ibuprofen as needed",
      lastVisit: "2024-01-25",
      nextAppointment: "2024-02-25",
      primaryDoctor: "Dr. Michael Chen",
      department: "Orthopedics",
      status: "active",
      priority: "routine",
    },
    {
      id: "P001851",
      firstName: "Lisa",
      lastName: "Brown",
      dateOfBirth: "1971-11-12",
      age: 52,
      gender: "female",
      phone: "(03) 9876 5440",
      email: "lisa.brown@email.com",
      address: "654 Spencer Street",
      city: "Melbourne",
      state: "VIC",
      postcode: "3003",
      emergencyContact: "David Brown",
      emergencyPhone: "(03) 9876 5441",
      bloodType: "A-",
      allergies: "Aspirin",
      medications: "Levothyroxine 75mcg daily",
      lastVisit: "2024-01-18",
      nextAppointment: "2024-02-18",
      primaryDoctor: "Dr. Patricia Lee",
      department: "General Surgery",
      status: "active",
      priority: "urgent",
    },
    {
      id: "P001852",
      firstName: "Robert",
      lastName: "White",
      dateOfBirth: "1952-04-03",
      age: 71,
      gender: "male",
      phone: "(03) 9876 5442",
      address: "987 Russell Street",
      city: "Melbourne",
      state: "VIC",
      postcode: "3000",
      emergencyContact: "Margaret White",
      emergencyPhone: "(03) 9876 5443",
      bloodType: "O+",
      allergies: "Sulfa drugs",
      medications: "Warfarin 5mg daily, Metoprolol 50mg twice daily",
      lastVisit: "2024-01-12",
      primaryDoctor: "Dr. Robert White",
      department: "Pediatrics",
      status: "inactive",
      priority: "routine",
    },
  ];

  useEffect(() => {
    // Initialize with mock data
    setPatients(mockPatients);
  }, []);

  const handleSearch = async () => {
    setIsLoading(true);
    setSearchPerformed(true);
    console.log('Searching patients:', { searchTerm, searchBy, departmentFilter, statusFilter });

    // Simulate API call delay
    setTimeout(() => {
      let filtered = patients;

      // Filter by search term and search type
      if (searchTerm) {
        filtered = filtered.filter(patient => {
          switch (searchBy) {
            case "name":
              const fullName = `${patient.firstName} ${patient.lastName}`.toLowerCase();
              return fullName.includes(searchTerm.toLowerCase());
            case "id":
              return patient.id.toLowerCase().includes(searchTerm.toLowerCase());
            case "phone":
              return patient.phone.replace(/[^\d]/g, '').includes(searchTerm.replace(/[^\d]/g, ''));
            case "email":
              return patient.email?.toLowerCase().includes(searchTerm.toLowerCase()) || false;
            default:
              return true;
          }
        });
      }

      // Filter by department
      if (departmentFilter !== "all") {
        filtered = filtered.filter(patient => 
          patient.department.toLowerCase() === departmentFilter.toLowerCase()
        );
      }

      // Filter by status
      if (statusFilter !== "all") {
        filtered = filtered.filter(patient => patient.status === statusFilter);
      }

      setFilteredPatients(filtered);
      setIsLoading(false);
    }, 800);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSearchBy("name");
    setDepartmentFilter("all");
    setStatusFilter("all");
    setFilteredPatients([]);
    setSearchPerformed(false);
    setSelectedPatient(null);
    console.log('Search cleared');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success text-success-foreground";
      case "inactive": return "bg-muted text-muted-foreground";
      case "discharged": return "bg-info text-info-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-destructive";
      case "urgent": return "text-warning";
      case "routine": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const departments = Array.from(new Set(patients.map(p => p.department)));

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Search className="h-6 w-6 text-primary" />
              Patient Search
            </h1>
            <p className="text-muted-foreground">
              Search and manage patient records across the hospital system
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary">
              {patients.length} Total Patients
            </Badge>
            <Button variant="outline" size="sm" data-testid="refresh-patients">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Search Controls */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Patients
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Search By</Label>
                <Select value={searchBy} onValueChange={setSearchBy}>
                  <SelectTrigger data-testid="select-search-by">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Patient Name</SelectItem>
                    <SelectItem value="id">Patient ID</SelectItem>
                    <SelectItem value="phone">Phone Number</SelectItem>
                    <SelectItem value="email">Email Address</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger data-testid="select-department">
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
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="discharged">Discharged</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="searchTerm">Search Term</Label>
                <Input
                  id="searchTerm"
                  placeholder={`Enter ${searchBy === 'name' ? 'patient name' : searchBy}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  data-testid="input-search-term"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                onClick={handleSearch}
                disabled={isLoading}
                data-testid="button-search"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Search Patients
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={clearSearch}
                data-testid="button-clear-search"
              >
                <Filter className="h-4 w-4 mr-2" />
                Clear Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchPerformed && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Search Results
                  {!isLoading && (
                    <Badge variant="secondary" className="ml-2">
                      {filteredPatients.length} found
                    </Badge>
                  )}
                </CardTitle>
                {filteredPatients.length > 0 && (
                  <Button variant="outline" size="sm" data-testid="export-results">
                    <Download className="h-4 w-4 mr-2" />
                    Export Results
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">Searching patient database...</p>
                </div>
              ) : filteredPatients.length === 0 ? (
                <div className="text-center py-8">
                  <div className="flex items-center justify-center w-12 h-12 bg-muted rounded-full mx-auto mb-4">
                    <Search className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">No patients found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search criteria or filters
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredPatients.map((patient) => (
                    <Card 
                      key={patient.id}
                      className="hover-elevate transition-all duration-300 cursor-pointer"
                      onClick={() => {
                        setSelectedPatient(patient);
                        onPatientSelect?.(patient);
                        console.log('Selected patient:', patient.id);
                      }}
                      data-testid={`patient-result-${patient.id}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-full">
                              <User className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-foreground">
                                  {patient.firstName} {patient.lastName}
                                </h3>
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
                              <div className="text-sm text-muted-foreground">
                                <span>Age {patient.age}</span>
                                <span className="mx-2">•</span>
                                <span>{patient.department}</span>
                                {patient.primaryDoctor && (
                                  <>
                                    <span className="mx-2">•</span>
                                    <span>{patient.primaryDoctor}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-sm font-medium text-foreground mb-1">
                                {patient.phone}
                              </div>
                              {patient.lastVisit && (
                                <div className="text-xs text-muted-foreground">
                                  Last visit: {new Date(patient.lastVisit).toLocaleDateString()}
                                </div>
                              )}
                            </div>
                            
                            <Badge className={cn(getStatusColor(patient.status))}>
                              {patient.status}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Patient Detail Dialog */}
        {selectedPatient && (
          <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Patient Details - {selectedPatient.firstName} {selectedPatient.lastName}
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedPatient.firstName} {selectedPatient.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">Full Name</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedPatient.dateOfBirth} (Age {selectedPatient.age})
                      </p>
                      <p className="text-xs text-muted-foreground">Date of Birth</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground capitalize">
                        {selectedPatient.gender}
                      </p>
                      <p className="text-xs text-muted-foreground">Gender</p>
                    </div>
                    {selectedPatient.bloodType && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {selectedPatient.bloodType}
                        </p>
                        <p className="text-xs text-muted-foreground">Blood Type</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedPatient.phone}
                      </p>
                      <p className="text-xs text-muted-foreground">Phone</p>
                    </div>
                    {selectedPatient.email && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {selectedPatient.email}
                        </p>
                        <p className="text-xs text-muted-foreground">Email</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedPatient.address}<br />
                        {selectedPatient.city}, {selectedPatient.state} {selectedPatient.postcode}
                      </p>
                      <p className="text-xs text-muted-foreground">Address</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedPatient.emergencyContact} - {selectedPatient.emergencyPhone}
                      </p>
                      <p className="text-xs text-muted-foreground">Emergency Contact</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Medical Information */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      Medical Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    {selectedPatient.primaryDoctor && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {selectedPatient.primaryDoctor}
                        </p>
                        <p className="text-xs text-muted-foreground">Primary Doctor</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedPatient.department}
                      </p>
                      <p className="text-xs text-muted-foreground">Department</p>
                    </div>
                    {selectedPatient.allergies && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {selectedPatient.allergies}
                        </p>
                        <p className="text-xs text-muted-foreground">Allergies</p>
                      </div>
                    )}
                    {selectedPatient.medications && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {selectedPatient.medications}
                        </p>
                        <p className="text-xs text-muted-foreground">Current Medications</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Appointment History */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Appointment History
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    {selectedPatient.lastVisit && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {new Date(selectedPatient.lastVisit).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Last Visit</p>
                      </div>
                    )}
                    {selectedPatient.nextAppointment && (
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {new Date(selectedPatient.nextAppointment).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Next Appointment</p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Badge className={cn(getStatusColor(selectedPatient.status))}>
                        {selectedPatient.status}
                      </Badge>
                      <Badge 
                        className={cn(
                          "text-xs",
                          getPriorityColor(selectedPatient.priority)
                        )}
                        variant="secondary"
                      >
                        {selectedPatient.priority}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-between pt-6">
                <div className="flex gap-3">
                  <Button variant="outline" data-testid="view-full-record">
                    <Eye className="h-4 w-4 mr-2" />
                    View Full Record
                  </Button>
                  <Button variant="outline" data-testid="edit-patient">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Patient
                  </Button>
                </div>
                <div className="flex gap-3">
                  <Button data-testid="book-appointment">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Appointment
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}