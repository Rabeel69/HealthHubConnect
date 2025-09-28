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
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  UserPlus,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  Shield,
  AlertCircle,
  CheckCircle,
  Camera,
  FileText,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

type EnrollmentStep = "personal" | "contact" | "medical" | "insurance" | "review" | "success";

interface PatientEnrollmentProps {
  onComplete?: (enrollment: any) => void;
}

export function PatientEnrollment({ onComplete }: PatientEnrollmentProps) {
  const [currentStep, setCurrentStep] = useState<EnrollmentStep>("personal");
  const [loading, setLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    maritalStatus: "",
    occupation: "",
    
    // Contact Information
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    postcode: "",
    emergencyContact: "",
    emergencyPhone: "",
    
    // Medical Information
    allergies: "",
    medications: "",
    medicalHistory: "",
    primaryDoctor: "",
    bloodType: "",
    smoking: false,
    alcohol: false,
    
    // Insurance Information
    insuranceProvider: "",
    policyNumber: "",
    membershipNumber: "",
    hasPrivateHealth: false,
    hasLifeInsurance: false,
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    console.log(`Updated ${field}:`, value);
  };

  const steps = [
    { id: "personal", title: "Personal", icon: User },
    { id: "contact", title: "Contact", icon: Phone },
    { id: "medical", title: "Medical", icon: Heart },
    { id: "insurance", title: "Insurance", icon: Shield },
    { id: "review", title: "Review", icon: FileText },
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  const handleNext = () => {
    const stepOrder: EnrollmentStep[] = ["personal", "contact", "medical", "insurance", "review"];
    const currentIndex = stepOrder.indexOf(currentStep);
    
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
    } else if (currentStep === "review") {
      handleSubmitEnrollment();
    }
  };

  const handleBack = () => {
    const stepOrder: EnrollmentStep[] = ["personal", "contact", "medical", "insurance", "review"];
    const currentIndex = stepOrder.indexOf(currentStep);
    
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const handleSubmitEnrollment = async () => {
    setLoading(true);
    console.log('Submitting enrollment:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setCurrentStep("success");
      onComplete?.(formData);
    }, 2000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePhoto(e.target?.result as string);
        console.log('Profile photo uploaded');
      };
      reader.readAsDataURL(file);
    }
  };

  // Personal Information Step
  if (currentStep === "personal") {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-primary" />
              Patient Enrollment - Personal Information
            </CardTitle>
            <div className="flex items-center gap-2">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <div key={step.id} className="flex items-center">
                    <div className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium",
                      index <= currentStepIndex 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                    )}>
                      <StepIcon className="h-4 w-4" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className={cn(
                        "w-8 h-px ml-2",
                        index < currentStepIndex ? "bg-primary" : "bg-muted"
                      )} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <p className="text-muted-foreground">
            Enter the patient's personal details to create their medical record
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Photo */}
          <div className="flex items-start gap-6">
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="flex items-center justify-center w-24 h-24 bg-muted rounded-full overflow-hidden">
                  {profilePhoto ? (
                    <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="h-12 w-12 text-muted-foreground" />
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  data-testid="input-profile-photo"
                />
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-1">
                  <Camera className="h-3 w-3" />
                </div>
              </div>
              <p className="text-xs text-center text-muted-foreground max-w-24">
                Click to upload profile photo
              </p>
            </div>
            
            <div className="flex-1 grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  data-testid="input-first-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  data-testid="input-last-name"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                data-testid="input-date-of-birth"
              />
            </div>
            <div className="space-y-2">
              <Label>Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => updateFormData("gender", value)}>
                <SelectTrigger data-testid="select-gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Marital Status</Label>
              <Select value={formData.maritalStatus} onValueChange={(value) => updateFormData("maritalStatus", value)}>
                <SelectTrigger data-testid="select-marital-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married">Married</SelectItem>
                  <SelectItem value="divorced">Divorced</SelectItem>
                  <SelectItem value="widowed">Widowed</SelectItem>
                  <SelectItem value="separated">Separated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="occupation">Occupation</Label>
            <Input
              id="occupation"
              placeholder="Enter occupation"
              value={formData.occupation}
              onChange={(e) => updateFormData("occupation", e.target.value)}
              data-testid="input-occupation"
            />
          </div>

          <div className="flex justify-end">
            <Button 
              onClick={handleNext}
              disabled={!formData.firstName || !formData.lastName || !formData.dateOfBirth || !formData.gender}
              data-testid="button-next-to-contact"
            >
              Continue to Contact Information
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Contact Information Step
  if (currentStep === "contact") {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" />
            Contact Information
          </CardTitle>
          <p className="text-muted-foreground">
            Enter contact details and emergency contact information
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Primary Contact</h3>
            <div className="grid md:grid-cols-2 gap-4">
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

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Address</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Street Address *</Label>
                <Input
                  id="address"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={(e) => updateFormData("address", e.target.value)}
                  data-testid="input-address"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="Melbourne"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                    data-testid="input-city"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Select value={formData.state} onValueChange={(value) => updateFormData("state", value)}>
                    <SelectTrigger data-testid="select-state">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="VIC">Victoria</SelectItem>
                      <SelectItem value="NSW">New South Wales</SelectItem>
                      <SelectItem value="QLD">Queensland</SelectItem>
                      <SelectItem value="SA">South Australia</SelectItem>
                      <SelectItem value="WA">Western Australia</SelectItem>
                      <SelectItem value="TAS">Tasmania</SelectItem>
                      <SelectItem value="NT">Northern Territory</SelectItem>
                      <SelectItem value="ACT">Australian Capital Territory</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postcode">Postcode *</Label>
                  <Input
                    id="postcode"
                    placeholder="3000"
                    value={formData.postcode}
                    onChange={(e) => updateFormData("postcode", e.target.value)}
                    data-testid="input-postcode"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Emergency Contact</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
                <Input
                  id="emergencyContact"
                  placeholder="Enter emergency contact name"
                  value={formData.emergencyContact}
                  onChange={(e) => updateFormData("emergencyContact", e.target.value)}
                  data-testid="input-emergency-contact"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyPhone">Emergency Contact Phone *</Label>
                <Input
                  id="emergencyPhone"
                  type="tel"
                  placeholder="(03) 9876 5432"
                  value={formData.emergencyPhone}
                  onChange={(e) => updateFormData("emergencyPhone", e.target.value)}
                  data-testid="input-emergency-phone"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} data-testid="button-back-to-personal">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Personal
            </Button>
            <Button 
              onClick={handleNext}
              disabled={!formData.phone || !formData.address || !formData.city || !formData.state || !formData.postcode || !formData.emergencyContact || !formData.emergencyPhone}
              data-testid="button-next-to-medical"
            >
              Continue to Medical Information
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Medical Information Step
  if (currentStep === "medical") {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Medical Information
          </CardTitle>
          <p className="text-muted-foreground">
            Enter medical history and health information
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bloodType">Blood Type</Label>
              <Select value={formData.bloodType} onValueChange={(value) => updateFormData("bloodType", value)}>
                <SelectTrigger data-testid="select-blood-type">
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="primaryDoctor">Primary Doctor</Label>
              <Input
                id="primaryDoctor"
                placeholder="Dr. Smith"
                value={formData.primaryDoctor}
                onChange={(e) => updateFormData("primaryDoctor", e.target.value)}
                data-testid="input-primary-doctor"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Known Allergies</Label>
            <Textarea
              id="allergies"
              placeholder="List any known allergies (medications, foods, environmental)..."
              value={formData.allergies}
              onChange={(e) => updateFormData("allergies", e.target.value)}
              className="min-h-[80px]"
              data-testid="textarea-allergies"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="medications">Current Medications</Label>
            <Textarea
              id="medications"
              placeholder="List current medications and dosages..."
              value={formData.medications}
              onChange={(e) => updateFormData("medications", e.target.value)}
              className="min-h-[80px]"
              data-testid="textarea-medications"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="medicalHistory">Medical History</Label>
            <Textarea
              id="medicalHistory"
              placeholder="Previous medical conditions, surgeries, hospitalizations..."
              value={formData.medicalHistory}
              onChange={(e) => updateFormData("medicalHistory", e.target.value)}
              className="min-h-[100px]"
              data-testid="textarea-medical-history"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Lifestyle</h3>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="smoking"
                  checked={formData.smoking}
                  onCheckedChange={(checked) => updateFormData("smoking", checked)}
                  data-testid="checkbox-smoking"
                />
                <Label htmlFor="smoking" className="text-sm">Smoking</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="alcohol"
                  checked={formData.alcohol}
                  onCheckedChange={(checked) => updateFormData("alcohol", checked)}
                  data-testid="checkbox-alcohol"
                />
                <Label htmlFor="alcohol" className="text-sm">Regular alcohol consumption</Label>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} data-testid="button-back-to-contact">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Contact
            </Button>
            <Button onClick={handleNext} data-testid="button-next-to-insurance">
              Continue to Insurance Information
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Insurance Information Step
  if (currentStep === "insurance") {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Insurance Information
          </CardTitle>
          <p className="text-muted-foreground">
            Enter insurance and healthcare coverage details
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasPrivateHealth"
                checked={formData.hasPrivateHealth}
                onCheckedChange={(checked) => updateFormData("hasPrivateHealth", checked)}
                data-testid="checkbox-private-health"
              />
              <Label htmlFor="hasPrivateHealth">Has Private Health Insurance</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasLifeInsurance"
                checked={formData.hasLifeInsurance}
                onCheckedChange={(checked) => updateFormData("hasLifeInsurance", checked)}
                data-testid="checkbox-life-insurance"
              />
              <Label htmlFor="hasLifeInsurance">Has Life Insurance</Label>
            </div>
          </div>

          {formData.hasPrivateHealth && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Private Health Insurance</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                  <Select value={formData.insuranceProvider} onValueChange={(value) => updateFormData("insuranceProvider", value)}>
                    <SelectTrigger data-testid="select-insurance-provider">
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bupa">Bupa</SelectItem>
                      <SelectItem value="medibank">Medibank</SelectItem>
                      <SelectItem value="ahm">AHM</SelectItem>
                      <SelectItem value="nib">NIB</SelectItem>
                      <SelectItem value="hcf">HCF</SelectItem>
                      <SelectItem value="gmhba">GMHBA</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="policyNumber">Policy Number</Label>
                  <Input
                    id="policyNumber"
                    placeholder="Enter policy number"
                    value={formData.policyNumber}
                    onChange={(e) => updateFormData("policyNumber", e.target.value)}
                    data-testid="input-policy-number"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="membershipNumber">Membership Number</Label>
                <Input
                  id="membershipNumber"
                  placeholder="Enter membership number"
                  value={formData.membershipNumber}
                  onChange={(e) => updateFormData("membershipNumber", e.target.value)}
                  data-testid="input-membership-number"
                />
              </div>
            </div>
          )}

          <Card className="bg-info/5 border-info/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-info text-info-foreground rounded-full">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Medicare Information</h4>
                  <p className="text-sm text-muted-foreground">
                    Medicare details will be collected during your first visit or can be updated later in your patient profile.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} data-testid="button-back-to-medical">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Medical
            </Button>
            <Button onClick={handleNext} data-testid="button-next-to-review">
              Review & Submit
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Review Step
  if (currentStep === "review") {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Review Enrollment Information
          </CardTitle>
          <p className="text-muted-foreground">
            Please review all information before submitting the enrollment
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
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
                  <p className="text-sm font-medium text-foreground">{formData.firstName} {formData.lastName}</p>
                  <p className="text-xs text-muted-foreground">Full Name</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{formData.dateOfBirth}</p>
                  <p className="text-xs text-muted-foreground">Date of Birth</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground capitalize">{formData.gender}</p>
                  <p className="text-xs text-muted-foreground">Gender</p>
                </div>
                {formData.occupation && (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.occupation}</p>
                    <p className="text-xs text-muted-foreground">Occupation</p>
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
                  <p className="text-sm font-medium text-foreground">{formData.phone}</p>
                  <p className="text-xs text-muted-foreground">Phone</p>
                </div>
                {formData.email && (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.email}</p>
                    <p className="text-xs text-muted-foreground">Email</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {formData.address}, {formData.city}, {formData.state} {formData.postcode}
                  </p>
                  <p className="text-xs text-muted-foreground">Address</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {formData.emergencyContact} - {formData.emergencyPhone}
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
                {formData.bloodType && (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.bloodType}</p>
                    <p className="text-xs text-muted-foreground">Blood Type</p>
                  </div>
                )}
                {formData.primaryDoctor && (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.primaryDoctor}</p>
                    <p className="text-xs text-muted-foreground">Primary Doctor</p>
                  </div>
                )}
                {formData.allergies && (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.allergies}</p>
                    <p className="text-xs text-muted-foreground">Allergies</p>
                  </div>
                )}
                {(formData.smoking || formData.alcohol) && (
                  <div>
                    <div className="flex gap-2">
                      {formData.smoking && <Badge variant="secondary">Smoker</Badge>}
                      {formData.alcohol && <Badge variant="secondary">Alcohol</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground">Lifestyle</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Insurance Information */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Insurance Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="flex gap-2">
                  {formData.hasPrivateHealth && <Badge variant="default">Private Health</Badge>}
                  {formData.hasLifeInsurance && <Badge variant="default">Life Insurance</Badge>}
                  {!formData.hasPrivateHealth && !formData.hasLifeInsurance && (
                    <Badge variant="secondary">No Private Insurance</Badge>
                  )}
                </div>
                {formData.hasPrivateHealth && formData.insuranceProvider && (
                  <div>
                    <p className="text-sm font-medium text-foreground capitalize">{formData.insuranceProvider}</p>
                    <p className="text-xs text-muted-foreground">Insurance Provider</p>
                  </div>
                )}
                {formData.policyNumber && (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.policyNumber}</p>
                    <p className="text-xs text-muted-foreground">Policy Number</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} data-testid="button-back-to-insurance">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Insurance
            </Button>
            <Button 
              onClick={handleNext}
              disabled={loading}
              data-testid="button-submit-enrollment"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Enrolling Patient...
                </>
              ) : (
                <>
                  Complete Enrollment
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
    const patientId = `P${Date.now().toString().slice(-6)}`;
    
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-success text-success-foreground rounded-full mx-auto mb-6">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Patient Enrollment Complete!
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            <strong>{formData.firstName} {formData.lastName}</strong> has been successfully enrolled in the system
          </p>
          
          <Card className="bg-primary/5 border-primary/20 text-left mb-6">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3">Patient Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Patient ID:</span>
                  <span className="font-semibold font-mono">{patientId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Full Name:</span>
                  <span className="font-semibold">{formData.firstName} {formData.lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date of Birth:</span>
                  <span className="font-semibold">{formData.dateOfBirth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-semibold">{formData.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-sm text-muted-foreground mb-6">
            <p>📧 Welcome email sent to {formData.email || "registered email"}</p>
            <p>💳 Patient card will be mailed to the registered address</p>
            <p>📱 Patient portal access will be activated within 24 hours</p>
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={() => setCurrentStep("personal")} data-testid="button-enroll-another">
              Enroll Another Patient
            </Button>
            <Button variant="outline" data-testid="button-view-patient">
              View Patient Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}