import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { Loader2, Github, Mail } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner';

interface LoginScreenProps {
  onLogin: () => void;
  onSwitchToRegister: () => void;
}

export function LoginScreen({ onLogin, onSwitchToRegister }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate login
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (email && password) {
      onLogin();
    } else {
      setError('Please fill in all fields');
    }
    setIsLoading(false);
  };

  const handleGithubLogin = async () => {
    setIsGithubLoading(true);
    setError('');
    
    try {
      // Simulate GitHub OAuth flow
      toast.success('Redirecting to GitHub...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful OAuth
      const mockResponse = { success: true, user: { name: 'GitHub User', email: 'user@github.com' } };
      
      if (mockResponse.success) {
        toast.success('GitHub authentication successful!');
        console.log('GitHub login successful:', mockResponse.user);
        onLogin();
      } else {
        throw new Error('GitHub authentication failed');
      }
    } catch (error) {
      console.error('GitHub login error:', error);
      setError('GitHub authentication failed. Please try again.');
      toast.error('GitHub login failed');
    } finally {
      setIsGithubLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setError('');
    
    try {
      // Simulate Google OAuth flow
      toast.success('Redirecting to Google...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful OAuth
      const mockResponse = { success: true, user: { name: 'Google User', email: 'user@gmail.com' } };
      
      if (mockResponse.success) {
        toast.success('Google authentication successful!');
        console.log('Google login successful:', mockResponse.user);
        onLogin();
      } else {
        throw new Error('Google authentication failed');
      }
    } catch (error) {
      console.error('Google login error:', error);
      setError('Google authentication failed. Please try again.');
      toast.error('Google login failed');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast.success('Password reset link sent to your email');
    console.log('Password reset requested for:', email);
    // TODO: Implement password reset flow
  };

  const handlePrivacyPolicy = () => {
    toast.success('Privacy Policy opened');
    console.log('Privacy Policy accessed');
    // TODO: Open privacy policy modal or page
  };

  const handleTermsOfService = () => {
    toast.success('Terms of Service opened');
    console.log('Terms of Service accessed');
    // TODO: Open terms of service modal or page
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
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground">Sign in to your AI evaluation platform</p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center">Sign in</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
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
                onClick={handleGithubLogin}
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
                onClick={handleGoogleLogin}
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
              Don't have an account?{' '}
              <button
                onClick={onSwitchToRegister}
                className="font-medium text-primary hover:underline"
              >
                Sign up
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-xs text-muted-foreground">
          By signing in, you agree to our{' '}
          <button
            onClick={handleTermsOfService}
            className="text-primary hover:underline"
          >
            Terms of Service
          </button>{' '}
          and{' '}
          <button
            onClick={handlePrivacyPolicy}
            className="text-primary hover:underline"
          >
            Privacy Policy
          </button>
        </div>
      </div>
    </div>
  );
}