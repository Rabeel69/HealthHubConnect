import { AppointmentBooking } from '../AppointmentBooking';

export default function AppointmentBookingExample() {
  return (
    <div className="p-6 min-h-screen bg-background">
      <AppointmentBooking 
        patientMode={false}
        onComplete={(booking) => console.log('Appointment booked:', booking)}
      />
    </div>
  );
}