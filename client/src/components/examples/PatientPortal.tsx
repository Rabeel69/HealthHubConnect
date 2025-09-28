import { PatientPortal } from '../PatientPortal';

export default function PatientPortalExample() {
  return (
    <PatientPortal 
      onBookAppointment={() => console.log('Book appointment clicked')}
    />
  );
}