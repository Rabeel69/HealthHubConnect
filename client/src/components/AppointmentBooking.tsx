import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type BookingStep = "details" | "datetime" | "confirmation" | "success";

interface AppointmentBookingProps {
  patientMode?: boolean;
  onComplete?: (booking: any) => void;
}

export function AppointmentBooking({ patientMode = false, onComplete }: AppointmentBookingProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>("details");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    appointmentType: "",
    notes: "",
    urgency: "routine",
  });

  // Mock data - todo: remove mock functionality
  const departments = [
    { value: "cardiology", label: "Cardiology", icon: "❤️" },
    { value: "neurology", label: "Neurology", icon: "🧠" },
    { value: "orthopedics", label: "Orthopedics", icon: "🦴" },
    { value: "pediatrics", label: "Pediatrics", icon: "👶" },
    { value: "emergency", label: "Emergency", icon: "🚨" },
    { value: "general", label: "General Medicine", icon: "🩺" },
  ];

  const doctors = {
    cardiology: [
      { value: "dr-carter", label: "Dr. Emily Carter", available: true },
      { value: "dr-johnson", label: "Dr. Michael Johnson", available: true },
    ],
    neurology: [
      { value: "dr-wilson", label: "Dr. James Wilson", available: true },
      { value: "dr-smith", label: "Dr. Sarah Smith", available: false },
    ],
    orthopedics: [
      { value: "dr-chen", label: "Dr. Michael Chen", available: true },
      { value: "dr-brown", label: "Dr. Lisa Brown", available: true },
    ],
    pediatrics: [
      { value: "dr-davis", label: "Dr. Sarah Johnson", available: false },
      { value: "dr-taylor", label: "Dr. Mark Taylor", available: true },
    ],
    emergency: [
      { value: "dr-emergency", label: "Emergency Staff", available: true },
    ],
    general: [
      { value: "dr-general", label: "Dr. Patricia Lee", available: true },
      { value: "dr-white", label: "Dr. Robert White", available: true },
    ],
  };

  const timeSlots = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30"
  ];

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    console.log(`Updated ${field}:`, value);
  };

  const handleNext = () => {
    console.log('Moving to next step from:', currentStep);
    if (currentStep === "details") setCurrentStep("datetime");
    else if (currentStep === "datetime") setCurrentStep("confirmation");
    else if (currentStep === "confirmation") handleConfirmBooking();
  };

  const handleBack = () => {
    console.log('Moving to previous step from:', currentStep);
    if (currentStep === "datetime") setCurrentStep("details");
    else if (currentStep === "confirmation") setCurrentStep("datetime");
  };

  const handleConfirmBooking = async () => {
    setLoading(true);
    console.log('Confirming booking:', { ...formData, date: selectedDate, time: selectedTime });
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setCurrentStep("success");
      onComplete?.({ ...formData, date: selectedDate, time: selectedTime });
    }, 2000);
  };

  const canProceedFromDetails = formData.patientName && formData.phone && formData.department && formData.doctor;
  const canProceedFromDateTime = selectedDate && selectedTime;

  // Details Step
  if (currentStep === "details") {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            {patientMode ? "Book New Appointment" : "Schedule Patient Appointment"}
          </CardTitle>
          <p className="text-muted-foreground">
            {patientMode ? "Fill in your details to book an appointment" : "Enter patient details and appointment preferences"}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Patient Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Patient Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Full Name *</Label>
                <Input
                  id="patientName"
                  placeholder="Enter patient's full name"
                  value={formData.patientName}
                  onChange={(e) => updateFormData("patientName", e.target.value)}
                  data-testid="input-patient-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientId">Patient ID {patientMode ? "(if known)" : "*"}</Label>
                <Input
                  id="patientId"
                  placeholder={patientMode ? "Optional" : "P12345"}
                  value={formData.patientId}
                  onChange={(e) => updateFormData("patientId", e.target.value)}
                  data-testid="input-patient-id"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(03) 9876 5432"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="patient@example.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  data-testid="input-email"
                />
              </div>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Appointment Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Department *</Label>
                <Select value={formData.department} onValueChange={(value) => updateFormData("department", value)}>
                  <SelectTrigger data-testid="select-department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.value} value={dept.value}>
                        <span className="flex items-center gap-2">
                          <span>{dept.icon}</span>
                          {dept.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Doctor *</Label>
                <Select 
                  value={formData.doctor} 
                  onValueChange={(value) => updateFormData("doctor", value)}
                  disabled={!formData.department}
                >
                  <SelectTrigger data-testid="select-doctor">
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {formData.department && doctors[formData.department as keyof typeof doctors]?.map((doctor) => (
                      <SelectItem key={doctor.value} value={doctor.value} disabled={!doctor.available}>
                        <div className="flex items-center justify-between w-full">
                          <span>{doctor.label}</span>
                          <Badge variant={doctor.available ? "default" : "secondary"} className="ml-2">
                            {doctor.available ? "Available" : "Busy"}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Appointment Type</Label>
                <Select value={formData.appointmentType} onValueChange={(value) => updateFormData("appointmentType", value)}>
                  <SelectTrigger data-testid="select-appointment-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultation">Consultation</SelectItem>
                    <SelectItem value="followup">Follow-up</SelectItem>
                    <SelectItem value="procedure">Procedure</SelectItem>
                    <SelectItem value="checkup">Check-up</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Urgency Level</Label>
                <Select value={formData.urgency} onValueChange={(value) => updateFormData("urgency", value)}>
                  <SelectTrigger data-testid="select-urgency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="routine">Routine</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any additional information or symptoms..."
                value={formData.notes}
                onChange={(e) => updateFormData("notes", e.target.value)}
                className="min-h-[80px]"
                data-testid="textarea-notes"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button 
              onClick={handleNext}
              disabled={!canProceedFromDetails}
              data-testid="button-next-to-datetime"
            >
              Continue to Date & Time
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Date & Time Selection Step
  if (currentStep === "datetime") {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Select Date & Time
          </CardTitle>
          <p className="text-muted-foreground">
            Choose your preferred appointment date and time
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calendar */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Select Date</Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                className="rounded-md border"
                data-testid="calendar-picker"
              />
            </div>

            {/* Time Slots */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Available Time Slots</Label>
              {selectedDate ? (
                <div className="grid grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    const isAvailable = Math.random() > 0.3; // Mock availability
                    
                    return (
                      <Button
                        key={time}
                        variant={isSelected ? "default" : "outline"}
                        size="sm"
                        disabled={!isAvailable}
                        onClick={() => {
                          setSelectedTime(time);
                          console.log('Selected time:', time);
                        }}
                        className={cn(
                          "relative",
                          isSelected && "ring-2 ring-primary ring-offset-2",
                          !isAvailable && "opacity-50 cursor-not-allowed"
                        )}
                        data-testid={`time-slot-${time}`}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {time}
                        {!isAvailable && (
                          <Badge variant="destructive" className="absolute -top-2 -right-2 text-xs px-1 py-0">
                            Full
                          </Badge>
                        )}
                      </Button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Please select a date first</p>
                </div>
              )}
            </div>
          </div>

          {selectedDate && selectedTime && (
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-full">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Selected Appointment Time</h4>
                    <p className="text-sm text-muted-foreground">
                      {format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} data-testid="button-back-to-details">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Details
            </Button>
            <Button 
              onClick={handleNext}
              disabled={!canProceedFromDateTime}
              data-testid="button-next-to-confirmation"
            >
              Review & Confirm
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Confirmation Step
  if (currentStep === "confirmation") {
    const selectedDoctor = formData.department && doctors[formData.department as keyof typeof doctors]?.find(d => d.value === formData.doctor);
    const selectedDepartment = departments.find(d => d.value === formData.department);

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            Confirm Appointment
          </CardTitle>
          <p className="text-muted-foreground">
            Please review the appointment details before confirming
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Patient Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">Patient Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Patient Name</p>
                  <p className="font-semibold">{formData.patientName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-semibold">{formData.phone}</p>
                </div>
              </div>
              {formData.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold">{formData.email}</p>
                  </div>
                </div>
              )}
              {formData.patientId && (
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Patient ID</p>
                    <p className="font-semibold">{formData.patientId}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">Appointment Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Stethoscope className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-semibold">{selectedDepartment?.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Doctor</p>
                  <p className="font-semibold">{selectedDoctor && typeof selectedDoctor === 'object' ? selectedDoctor.label : 'Not selected'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="font-semibold">
                    {selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}
                  </p>
                </div>
              </div>
              {formData.appointmentType && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-semibold capitalize">{formData.appointmentType}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {formData.urgency !== "routine" && (
            <Card className={cn(
              "border-2",
              formData.urgency === "emergency" ? "border-destructive bg-destructive/5" : "border-warning bg-warning/5"
            )}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <AlertCircle className={cn(
                    "h-5 w-5",
                    formData.urgency === "emergency" ? "text-destructive" : "text-warning"
                  )} />
                  <div>
                    <h4 className="font-semibold capitalize">{formData.urgency} Appointment</h4>
                    <p className="text-sm text-muted-foreground">
                      This appointment has been marked as {formData.urgency} priority
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {formData.notes && (
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Additional Notes</h4>
              <p className="text-muted-foreground bg-muted/30 p-3 rounded-md">{formData.notes}</p>
            </div>
          )}

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} data-testid="button-back-to-datetime">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Date & Time
            </Button>
            <Button 
              onClick={handleNext}
              disabled={loading}
              data-testid="button-confirm-booking"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Booking...
                </>
              ) : (
                <>
                  Confirm Appointment
                  <CheckCircle className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Success Step
  if (currentStep === "success") {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-success text-success-foreground rounded-full mx-auto mb-6">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Appointment Booked Successfully!
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Your appointment has been confirmed for <strong>{selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}</strong>
          </p>
          
          <Card className="bg-primary/5 border-primary/20 text-left mb-6">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3">Appointment Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Patient:</span>
                  <span className="font-semibold">{formData.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Doctor:</span>
                  <span className="font-semibold">{formData.doctor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="font-semibold">{formData.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference:</span>
                  <span className="font-semibold font-mono">APT{Date.now().toString().slice(-6)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-sm text-muted-foreground mb-6">
            <p>📧 A confirmation email has been sent to {formData.email || "your registered email"}</p>
            <p>📱 You will receive an SMS reminder 24 hours before your appointment</p>
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={() => setCurrentStep("details")} data-testid="button-book-another">
              Book Another Appointment
            </Button>
            <Button variant="outline" data-testid="button-view-appointments">
              View All Appointments
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}