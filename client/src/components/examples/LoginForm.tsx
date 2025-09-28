import { LoginForm } from '../LoginForm';

export default function LoginFormExample() {
  return (
    <LoginForm 
      onLogin={(role, credentials) => 
        console.log('Login successful:', { role, credentials })
      }
    />
  );
}