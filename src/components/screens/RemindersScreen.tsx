import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Plus, Bell, Clock, Repeat, ChevronRight } from 'lucide-react';

export function RemindersScreen() {
  const reminders = [
    {
      id: 1,
      title: 'Morning Medication',
      time: '8:00 AM',
      frequency: 'Daily',
      icon: '💊',
      color: 'bg-green-100 text-green-700',
      nextDue: 'Tomorrow',
      isActive: true
    },
    {
      id: 2,
      title: 'Lunch Feeding',
      time: '12:00 PM',
      frequency: 'Daily',
      icon: '🍽️',
      color: 'bg-primary/10 text-primary',
      nextDue: 'Today',
      isActive: true
    },
    {
      id: 3,
      title: 'Evening Walk',
      time: '6:00 PM',
      frequency: 'Daily',
      icon: '🚶',
      color: 'bg-blue-100 text-blue-700',
      nextDue: 'Today',
      isActive: true
    },
    {
      id: 4,
      title: 'Vet Checkup',
      time: '2:00 PM',
      frequency: 'Monthly',
      icon: '🏥',
      color: 'bg-red-100 text-red-700',
      nextDue: 'Next week',
      isActive: true
    },
    {
      id: 5,
      title: 'Grooming Session',
      time: '10:00 AM',
      frequency: 'Weekly',
      icon: '✂️',
      color: 'bg-purple-100 text-purple-700',
      nextDue: 'In 3 days',
      isActive: false
    }
  ];

  const upcomingCount = reminders.filter(r => r.nextDue.includes('Today')).length;

  return (
    <div className="h-full bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reminders</h1>
            <p className="text-gray-600 mt-1">
              {upcomingCount} reminders due today
            </p>
          </div>
          <div className="text-right">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Bell size={20} className="text-primary" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="p-4 bg-gradient-to-r from-primary/10 to-primary/5 border-0 rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <Clock size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Due Today</p>
                <p className="text-xl font-bold text-primary">{upcomingCount}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 bg-gradient-to-r from-accent/10 to-accent/5 border-0 rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                <Repeat size={18} className="text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-xl font-bold text-accent-foreground">
                  {reminders.filter(r => r.isActive).length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Reminders List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">All Reminders</h2>
            <Button variant="ghost" size="sm" className="text-primary">
              Sort by time
            </Button>
          </div>

          {reminders.map((reminder) => (
            <Card key={reminder.id} className="p-4 shadow-sm bg-white rounded-xl border-0 hover:shadow-md transition-all">
              <div className="flex items-center space-x-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${reminder.color}`}>
                  <span className="text-lg">{reminder.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{reminder.title}</h3>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={reminder.nextDue.includes('Today') ? 'default' : 'secondary'}
                        className={reminder.nextDue.includes('Today') ? 'bg-primary text-white' : ''}
                      >
                        {reminder.nextDue}
                      </Badge>
                      <ChevronRight size={16} className="text-gray-400" />
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{reminder.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Repeat size={14} />
                      <span>{reminder.frequency}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center">
        <Plus size={24} strokeWidth={2.5} />
      </button>
    </div>
  );
}