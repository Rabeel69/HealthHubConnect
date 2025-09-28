import { PatientSearch } from '../PatientSearch';

export default function PatientSearchExample() {
  return (
    <PatientSearch 
      onPatientSelect={(patient) => console.log('Selected patient:', patient)}
    />
  );
}