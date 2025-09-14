import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Edit3 } from 'lucide-react';

export function OnboardingScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-secondary to-background p-6">
      {/* Logo and Title */}
      <div className="text-center space-y-2 mb-8">
        <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto shadow-lg">
          <span className="text-2xl">🐾</span>
        </div>
        <h1 className="text-3xl font-bold">Dobbie</h1>
        <p className="text-lg text-muted-foreground">Your dog's wellness companion</p>
      </div>

      {/* Hero Illustration */}
      <div className="flex-1 flex items-center justify-center mb-8">
        <div className="relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1643435690300-a7af818ea471?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZyUyMGlsbHVzdHJhdGlvbnxlbnwxfHx8fDE3NTc2NzQwNzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Happy dog illustration"
            className="w-48 h-48 object-cover rounded-xl shadow-lg"
          />
          <button className="absolute bottom-2 right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors">
            <Edit3 size={16} className="text-primary-foreground" />
          </button>
          <div className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center animate-bounce shadow-md">
            <span className="text-lg">🐾</span>
          </div>
        </div>
      </div>

      {/* Sign In Form */}
      <div className="bg-card rounded-lg p-4 border border-border mb-6">
        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            className="w-full"
          />
          <Button 
            onClick={onNext}
            className="w-full"
            size="lg"
          >
            Sign In
          </Button>
        </div>
      </div>

      {/* Create Account */}
      <div className="text-center space-y-3">
        <p className="text-sm text-muted-foreground">Don't have an account?</p>
        <Button 
          variant="outline"
          size="lg"
          className="w-full"
        >
          Create Account
        </Button>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our{' '}
          <button className="text-primary underline hover:no-underline">
            Terms & Privacy Policy
          </button>
        </p>
      </div>
    </div>
  );
}