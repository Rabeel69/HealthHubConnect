import { Navigation } from '../Navigation';

export default function NavigationExample() {
  return (
    <div className="h-20">
      <Navigation 
        role="admin" 
        userName="Dr. Admin User" 
        onLogout={() => console.log('Logout clicked')}
      />
    </div>
  );
}