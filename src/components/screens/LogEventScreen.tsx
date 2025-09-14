import { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Label } from "../ui/label";
import { ArrowLeft, Calendar, Clock, UtensilsCrossed, Droplets, Zap, Pill, Stethoscope, Moon, Smile, Heart, Coffee, Bed } from 'lucide-react';

interface LogEventScreenProps {
  onBack: () => void;
}

export function LogEventScreen({ onBack }: LogEventScreenProps) {
  const [eventType, setEventType] = useState('');
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5));
  const [notes, setNotes] = useState('');

  const eventTypes = [
    { value: 'feed', label: 'Feed', icon: UtensilsCrossed },
    { value: 'pee', label: 'Pee', icon: Droplets },
    { value: 'poo', label: 'Poo', icon: Zap },
    { value: 'med', label: 'Medicine', icon: Pill },
    { value: 'vet', label: 'Vet Visit', icon: Stethoscope },
    { value: 'settle', label: 'Settle/Sleep', icon: Moon },
  ];

  const behaviorChips = [
    { label: 'Normal', icon: Smile },
    { label: 'Happy', icon: Heart },
    { label: 'Extra Hungry', icon: Coffee },
    { label: 'Sleepy', icon: Bed },
  ];

  const handleSave = () => {
    console.log('Saving event:', { eventType, time, notes });
    onBack();
  };

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold">Log Event</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-card rounded-lg p-4 border border-border space-y-4">
          {/* Event Type */}
          <div>
            <Label className="text-sm font-medium mb-2 block">
              What happened?
            </Label>
            <Select value={eventType} onValueChange={setEventType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                {eventTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center space-x-2">
                        <Icon size={16} />
                        <span>{type.label}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Date</Label>
              <div className="relative">
                <Input
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="pl-10"
                />
                <Calendar size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">Time</Label>
              <div className="relative">
                <Input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="pl-10"
                />
                <Clock size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Notes (optional)
            </Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes like appetite, mood..."
              className="h-24 resize-none"
            />
          </div>

          {/* Behavior chips */}
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Quick Tags
            </Label>
            <div className="flex flex-wrap gap-2">
              {behaviorChips.map((chip) => {
                const Icon = chip.icon;
                return (
                  <button
                    key={chip.label}
                    onClick={() => setNotes(prev => prev ? `${prev}, ${chip.label}` : chip.label)}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 flex items-center space-x-1"
                  >
                    <Icon size={12} />
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={!eventType}
          className="w-full"
          size="lg"
        >
          Save Event
        </Button>
      </div>
    </div>
  );
}