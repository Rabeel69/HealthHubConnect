import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Calendar,
  Phone,
  Stethoscope,
  Users,
  Award,
  Clock,
  Shield,
  Ambulance,
  Baby,
  Brain,
  User,
  Building2,
  Microscope,
  MapPin,
  Mail,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PatientPortalProps {
  onBookAppointment?: () => void;
}

export function PatientPortal({ onBookAppointment }: PatientPortalProps) {
  const [animatedStats, setAnimatedStats] = useState({ specialists: 0, patients: 0, hours: 0 });
  
  // Animate stats on mount
  useState(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ specialists: 50, patients: 10000, hours: 24 });
    }, 500);
    return () => clearTimeout(timer);
  });

  const services = [
    {
      title: "Emergency Care",
      description: "24/7 emergency services with rapid response teams and critical care units.",
      icon: Ambulance,
      features: ["Trauma Center", "ICU Facilities", "Emergency Surgery", "Pediatric Emergency"],
      buttonText: "Book Emergency Visit",
      variant: "destructive" as const,
    },
    {
      title: "Cardiology",
      description: "Comprehensive heart care including diagnostics, treatment, and rehabilitation.",
      icon: Heart,
      features: ["Cardiac Surgery", "Angioplasty", "Heart Monitoring", "Cardiac Rehab"],
      buttonText: "Consult Cardiologist",
      variant: "default" as const,
    },
    {
      title: "Maternity & Pediatrics",
      description: "Specialized care for mothers and children with modern birthing facilities.",
      icon: Baby,
      features: ["Labor & Delivery", "NICU", "Child Health", "Vaccinations"],
      buttonText: "Book Pediatric Visit",
      variant: "default" as const,
    },
    {
      title: "Neurology",
      description: "Advanced neurological care for brain and nervous system disorders.",
      icon: Brain,
      features: ["Stroke Care", "Neurosurgery", "Rehabilitation", "Epilepsy Treatment"],
      buttonText: "Neurological Consult",
      variant: "default" as const,
    },
  ];

  const doctors = [
    {
      name: "Dr. Emily Carter",
      specialty: "Cardiology",
      experience: "15+ years",
      rating: 4.9,
      available: true,
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Orthopedics", 
      experience: "12+ years",
      rating: 4.8,
      available: true,
    },
    {
      name: "Dr. Sarah Johnson",
      specialty: "Pediatrics",
      experience: "18+ years",
      rating: 4.9,
      available: false,
    },
    {
      name: "Dr. James Wilson",
      specialty: "Neurology",
      experience: "20+ years",
      rating: 4.7,
      available: true,
    },
  ];

  const facilities = [
    {
      title: "Emergency Department",
      description: "State-of-the-art emergency care with 24/7 availability",
      icon: Ambulance,
    },
    {
      title: "Surgical Suites",
      description: "Modern operating theaters with advanced surgical equipment",
      icon: Microscope,
    },
    {
      title: "Diagnostic Imaging",
      description: "Complete imaging services including MRI, CT, and X-ray",
      icon: Building2,
    },
    {
      title: "Laboratory Services",
      description: "Comprehensive lab testing with rapid result turnaround",
      icon: Microscope,
    },
  ];

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-info text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="block">Your Health,</span>
                <span className="block">Our Priority</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 opacity-90">
                Experience world-class healthcare with compassion and cutting-edge technology at Pakenham Hospital
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold">{animatedStats.specialists}</div>
                  <div className="text-sm opacity-75">Specialists</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{animatedStats.patients.toLocaleString()}</div>
                  <div className="text-sm opacity-75">Patients Treated</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{animatedStats.hours}</div>
                  <div className="text-sm opacity-75">Hours Emergency</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  variant="secondary"
                  onClick={onBookAppointment}
                  data-testid="hero-book-appointment"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Appointment
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Phone className="h-5 w-5 mr-2" />
                  Emergency Contact
                </Button>
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                  <Stethoscope className="h-5 w-5 mr-2" />
                  Our Services
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover-elevate">
                  <CardContent className="p-4 text-center">
                    <User className="h-8 w-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">Expert Doctors</span>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover-elevate">
                  <CardContent className="p-4 text-center">
                    <Building2 className="h-8 w-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">Advanced Equipment</span>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover-elevate">
                  <CardContent className="p-4 text-center">
                    <Heart className="h-8 w-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">Compassionate Care</span>
                  </CardContent>
                </Card>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover-elevate">
                  <CardContent className="p-4 text-center">
                    <Clock className="h-8 w-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">24/7 Service</span>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">About Pakenham Hospital</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Providing exceptional healthcare services since 1985
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Committed to Your Well-being</h3>
              <p className="text-muted-foreground mb-8">
                Pakenham Hospital is a state-of-the-art medical facility dedicated to delivering comprehensive 
                healthcare services to our community. Our team of experienced professionals is committed to 
                providing personalized care with the latest medical technology.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-lg">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Accredited Excellence</h4>
                    <p className="text-sm text-muted-foreground">Fully accredited by Australian healthcare standards</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-lg">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">24/7 Emergency</h4>
                    <p className="text-sm text-muted-foreground">Round-the-clock emergency care services</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-lg">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Multidisciplinary Team</h4>
                    <p className="text-sm text-muted-foreground">Collaborative approach to patient care</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary/10 text-primary rounded-lg">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Patient Safety</h4>
                    <p className="text-sm text-muted-foreground">Highest standards of safety and hygiene</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <Card className="bg-gradient-to-br from-primary/5 to-info/5 border-primary/20">
                <CardContent className="p-8 text-center">
                  <div className="flex items-center justify-center w-20 h-20 bg-primary/10 text-primary rounded-full mx-auto mb-6">
                    <Building2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Pakenham Hospital Main Building</h3>
                  
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">35+</div>
                      <div className="text-sm text-muted-foreground">Years Service</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">150+</div>
                      <div className="text-sm text-muted-foreground">Medical Staff</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">12</div>
                      <div className="text-sm text-muted-foreground">Departments</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Medical Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive healthcare solutions for all your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-lg mb-4">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  
                  <ul className="text-xs text-muted-foreground space-y-1 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    size="sm" 
                    variant={service.variant}
                    className="w-full"
                    onClick={onBookAppointment}
                    data-testid={`book-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {service.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Expert Doctors</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet our experienced medical professionals dedicated to your health
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mx-auto mb-4">
                    <User className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{doctor.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{doctor.specialty}</p>
                  <p className="text-xs text-muted-foreground mb-3">{doctor.experience} experience</p>
                  
                  <div className="flex items-center justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={cn(
                          "h-3 w-3",
                          i < Math.floor(doctor.rating) 
                            ? "text-warning fill-warning" 
                            : "text-muted-foreground"
                        )}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">{doctor.rating}</span>
                  </div>
                  
                  <Badge 
                    variant={doctor.available ? "default" : "secondary"}
                    className={cn(
                      "text-xs",
                      doctor.available ? "bg-success text-success-foreground" : ""
                    )}
                  >
                    {doctor.available ? "Available" : "Busy"}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">World-Class Facilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Modern medical equipment and comfortable environments for optimal patient care
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-info/10 text-info rounded-lg mx-auto mb-4">
                    <facility.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{facility.title}</h3>
                  <p className="text-sm text-muted-foreground">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-info/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Contact & Location</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-lg mx-auto mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Address</h3>
              <p className="text-sm text-muted-foreground">
                123 Hospital Drive<br />
                Pakenham, VIC 3810<br />
                Australia
              </p>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-lg mx-auto mb-4">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground">
                General: (03) 9876 5432<br />
                Emergency: 000<br />
                Appointments: (03) 9876 5433
              </p>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-lg mx-auto mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">
                info@pakenhamhospital.com.au<br />
                appointments@pakenhamhospital.com.au
              </p>
            </div>
          </div>
          
          <Button 
            size="lg" 
            onClick={onBookAppointment}
            data-testid="contact-book-appointment"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Book Your Appointment Today
          </Button>
        </div>
      </section>
    </div>
  );
}