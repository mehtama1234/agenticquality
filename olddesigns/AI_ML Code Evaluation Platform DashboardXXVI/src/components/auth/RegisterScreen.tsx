import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { Checkbox } from '../ui/checkbox';
import { Loader2, Github, Mail } from 'lucide-react';
import { toast } from 'sonner';

interface RegisterScreenProps {
  onRegister: () => void;
  onSwitchToLogin: () => void;
}

export function RegisterScreen({ onRegister, onSwitchToLogin }: RegisterScreenProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (!formData.agreeToTerms) {
      setError('Please agree to the terms and conditions');
      setIsLoading(false);
      return;
    }

    // Simulate registration
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (Object.values(formData).every(value => value !== '' && value !== false)) {
      onRegister();
    } else {
      setError('Please fill in all fields');
    }
    setIsLoading(false);
  };

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGithubSignup = async () => {
    setIsGithubLoading(true);
    setError('');
    
    try {
      // Simulate GitHub OAuth flow
      toast.success('Redirecting to GitHub...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful OAuth signup
      const mockResponse = { 
        success: true, 
        user: { 
          name: 'GitHub User', 
          email: 'user@github.com',
          firstName: 'GitHub',
          lastName: 'User'
        } 
      };
      
      if (mockResponse.success) {
        toast.success('GitHub registration successful!');
        console.log('GitHub signup successful:', mockResponse.user);
        onRegister();
      } else {
        throw new Error('GitHub registration failed');
      }
    } catch (error) {
      console.error('GitHub signup error:', error);
      setError('GitHub registration failed. Please try again.');
      toast.error('GitHub signup failed');
    } finally {
      setIsGithubLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    setError('');
    
    try {
      // Simulate Google OAuth flow
      toast.success('Redirecting to Google...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful OAuth signup
      const mockResponse = { 
        success: true, 
        user: { 
          name: 'Google User', 
          email: 'user@gmail.com',
          firstName: 'Google',
          lastName: 'User'
        } 
      };
      
      if (mockResponse.success) {
        toast.success('Google registration successful!');
        console.log('Google signup successful:', mockResponse.user);
        onRegister();
      } else {
        throw new Error('Google registration failed');
      }
    } catch (error) {
      console.error('Google signup error:', error);
      setError('Google registration failed. Please try again.');
      toast.error('Google signup failed');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleTermsOfService = () => {
    toast.success('Terms of Service opened');
    console.log('Terms of Service accessed');
    // TODO: Open terms of service modal or page
  };

  const handlePrivacyPolicy = () => {
    toast.success('Privacy Policy opened');
    console.log('Privacy Policy accessed');
    // TODO: Open privacy policy modal or page
  };

  const validatePassword = (password: string) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return 'Password must contain uppercase, lowercase, and number';
    }
    return null;
  };

  const handlePasswordChange = (value: string) => {
    updateFormData('password', value);
    if (value && formData.confirmPassword && value !== formData.confirmPassword) {
      setError('Passwords do not match');
    } else {
      setError('');
    }
  };

  const handleConfirmPasswordChange = (value: string) => {
    updateFormData('confirmPassword', value);
    if (value && formData.password && value !== formData.password) {
      setError('Passwords do not match');
    } else {
      setError('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-4">
            <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-primary rounded-sm"></div>
            </div>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
          <p className="text-muted-foreground">Get started with your AI evaluation platform</p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center">Sign up</CardTitle>
            <CardDescription className="text-center">
              Create your account to start evaluating AI models
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  required
                  className="h-11"
                />
                {formData.password && validatePassword(formData.password) && (
                  <p className="text-xs text-destructive">
                    {validatePassword(formData.password)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => updateFormData('agreeToTerms', checked as boolean)}
                />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={handleTermsOfService}
                    className="text-primary hover:underline"
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={handlePrivacyPolicy}
                    className="text-primary hover:underline"
                  >
                    Privacy Policy
                  </button>
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full h-11"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Create account'
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-muted"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="h-11"
                onClick={handleGithubSignup}
                disabled={isGithubLoading || isLoading}
              >
                {isGithubLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Github className="mr-2 h-4 w-4" />
                )}
                GitHub
              </Button>
              <Button 
                variant="outline" 
                className="h-11"
                onClick={handleGoogleSignup}
                disabled={isGoogleLoading || isLoading}
              >
                {isGoogleLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="mr-2 h-4 w-4" />
                )}
                Google
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <button
                onClick={onSwitchToLogin}
                className="font-medium text-primary hover:underline"
              >
                Sign in
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}