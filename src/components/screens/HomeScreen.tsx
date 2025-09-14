import { QuickActionButton } from "../QuickActionButton";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import {
  UtensilsCrossed,
  Droplets,
  Zap,
  Pill,
  Stethoscope,
  Moon,
  Clock,
  CheckCircle,
} from "lucide-react";

export function HomeScreen() {
  const quickActions = [
    {
      icon: UtensilsCrossed,
      label: "Feed",
      color: "primary" as const,
    },
    { icon: Droplets, label: "Pee", color: "accent" as const },
    { icon: Zap, label: "Poo", color: "secondary" as const },
    { icon: Pill, label: "Med", color: "primary" as const },
    {
      icon: Stethoscope,
      label: "Vet",
      color: "accent" as const,
    },
    {
      icon: Moon,
      label: "Settle",
      color: "secondary" as const,
    },
  ];

  const todaysReminders = [
    {
      id: 1,
      time: "8:00 AM",
      task: "Morning medication",
      completed: true,
    },
    {
      id: 2,
      time: "12:00 PM",
      task: "Lunch feeding",
      completed: false,
    },
    {
      id: 3,
      time: "3:00 PM",
      task: "Afternoon walk",
      completed: false,
    },
    {
      id: 4,
      time: "7:00 PM",
      task: "Evening feeding",
      completed: false,
    },
  ];

  return (
    <div className="min-h-full bg-background">
      {/* Header with Dog Profile */}
      <div className="bg-gradient-to-br from-primary to-primary/80 p-6 pb-8">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1559725482-8f2970cb2b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwZG9nJTIwYXZhdGFyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3Njc0MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Dog avatar"
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <span className="text-xs">🐾</span>
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-white">
              Good morning!
            </h1>
            <p className="text-white/90">
              How's Max doing today?
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 -mt-4 space-y-6">
        {/* Quick Actions */}
        <div className="bg-card rounded-lg p-4 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Quick Log</h2>
            <span className="text-sm text-muted-foreground">
              6 actions
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action, index) => (
              <QuickActionButton
                key={index}
                icon={action.icon}
                label={action.label}
                color={action.color}
                onClick={() =>
                  console.log(`Log ${action.label}`)
                }
              />
            ))}
          </div>
        </div>

        {/* Today's Reminders */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">
              Today's Reminders
            </h2>
            <button className="text-primary text-sm font-medium">
              View All
            </button>
          </div>

          <div className="space-y-2">
            {todaysReminders.map((reminder) => (
              <div
                key={reminder.id}
                className="bg-card rounded-lg p-3 border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="text-muted-foreground">
                    <Clock size={16} />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${reminder.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {reminder.task}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {reminder.time}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle
                      size={18}
                      className={
                        reminder.completed
                          ? "text-green-500 fill-current"
                          : "text-muted-foreground"
                      }
                      fill={
                        reminder.completed
                          ? "currentColor"
                          : "none"
                      }
                    />
                    {!reminder.completed && (
                      <button className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                        Mark Done
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}