import { useState } from 'react';
import Card from './Card';
import Input from './Input';
import Button from './Button';

const MOCK_CREDENTIALS = { email: 'admin@nebula.local', password: 'nebula2026' };

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Mock API delay
    setTimeout(() => {
      const isValid =
        email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password;

      if (isValid) {
        onLogin({ email });
      } else {
        setError('Invalid credentials. Try admin@skyline.io / skyline2025');
      }
      setIsLoading(false);
    }, 600);
  };

  const hasError = Boolean(error);

  return (
    <Card className="login-card">
      <div className="login-header">
        <h1>Nebula Control</h1>
        <p>Command Center — sign in to continue</p>
      </div>
      <form onSubmit={handleSubmit} className="login-form">
        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={hasError}
        />
        <Input
          id="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={hasError}
        />
        {error && <p className="error-message">{error}</p>}
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
    </Card>
  );
};

export default LoginForm;
