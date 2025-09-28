import { PatientEnrollment } from '../PatientEnrollment';

export default function PatientEnrollmentExample() {
  return (
    <div className="p-6 min-h-screen bg-background">
      <PatientEnrollment 
        onComplete={(enrollment) => console.log('Enrollment completed:', enrollment)}
      />
    </div>
  );
}