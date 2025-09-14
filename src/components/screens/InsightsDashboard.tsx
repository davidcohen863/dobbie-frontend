import { Progress } from "../ui/progress";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';
import { TrendingUp, Activity, Heart, Target, UtensilsCrossed, Droplets } from 'lucide-react';

export function InsightsDashboard() {
  const feedingData = [
    { day: 'Mon', meals: 3 },
    { day: 'Tue', meals: 3 },
    { day: 'Wed', meals: 2 },
    { day: 'Thu', meals: 3 },
    { day: 'Fri', meals: 3 },
    { day: 'Sat', meals: 2 },
    { day: 'Sun', meals: 3 }
  ];

  const toiletingData = [
    { day: 'Mon', pee: 6, poo: 2 },
    { day: 'Tue', pee: 5, poo: 3 },
    { day: 'Wed', pee: 7, poo: 2 },
    { day: 'Thu', pee: 6, poo: 2 },
    { day: 'Fri', pee: 5, poo: 1 },
    { day: 'Sat', pee: 8, poo: 3 },
    { day: 'Sun', pee: 6, poo: 2 }
  ];

  const settleData = [
    { day: 'Mon', score: 85 },
    { day: 'Tue', score: 92 },
    { day: 'Wed', score: 78 },
    { day: 'Thu', score: 88 },
    { day: 'Fri', score: 94 },
    { day: 'Sat', score: 82 },
    { day: 'Sun', score: 90 }
  ];

  const wellnessScore = 87;

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/90 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Insights</h1>
            <p className="text-white/90 mt-1">Max's wellness dashboard</p>
          </div>
          <div className="text-right">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Activity size={20} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Wellness Score */}
        <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                {/* Background circle */}
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgb(226, 232, 240)"
                  strokeWidth="3"
                />
                {/* Progress circle */}
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgb(34, 197, 94)"
                  strokeWidth="4"
                  strokeDasharray={`${wellnessScore}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-green-500">{wellnessScore}</span>
                <span className="text-xs text-muted-foreground">Wellness Score</span>
              </div>
            </div>
            <h2 className="text-lg font-semibold mb-2">Excellent Health!</h2>
            <p className="text-sm text-muted-foreground mb-2">Max is doing great this week</p>
            <p className="text-xs text-muted-foreground">Score based on feeding, exercise, and sleep patterns</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-lg p-3 border border-border">
            <div className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <UtensilsCrossed size={18} className="text-primary" />
              </div>
              <p className="text-lg font-semibold">21</p>
              <p className="text-xs text-muted-foreground">Meals</p>
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-3 border border-border">
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Droplets size={18} className="text-blue-600" />
              </div>
              <p className="text-lg font-semibold">43</p>
              <p className="text-xs text-muted-foreground">Bathroom breaks</p>
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-3 border border-border">
            <div className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Heart size={18} className="text-primary" />
              </div>
              <p className="text-lg font-semibold">8.2</p>
              <p className="text-xs text-muted-foreground">Avg settle score</p>
            </div>
          </div>
        </div>

        {/* Feeding Chart */}
        <div className="bg-card rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Weekly Feeding</h3>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full flex items-center">
              <TrendingUp size={12} className="mr-1" />
              Consistent
            </span>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feedingData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }} 
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: 'rgb(100, 116, 139)' }}
                  width={20}
                />
                <Bar dataKey="meals" fill="rgb(59, 130, 246)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Toileting Chart */}
        <div className="bg-card rounded-lg p-4 border border-border">
          <h3 className="text-lg font-medium mb-4">Toileting Frequency</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={toiletingData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }} 
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: 'rgb(100, 116, 139)' }}
                  width={20}
                />
                <Area 
                  type="monotone" 
                  dataKey="pee" 
                  stackId="1" 
                  stroke="rgb(59, 130, 246)" 
                  fill="rgba(59, 130, 246, 0.1)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="poo" 
                  stackId="1" 
                  stroke="rgb(245, 158, 11)" 
                  fill="rgba(245, 158, 11, 0.1)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-xs text-muted-foreground">Pee</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-xs text-muted-foreground">Poo</span>
            </div>
          </div>
        </div>

        {/* Settle Score Trend */}
        <div className="bg-card rounded-lg p-4 border border-border">
          <h3 className="text-lg font-medium mb-4">Settle Score Trend</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={settleData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }} 
                />
                <YAxis 
                  domain={[60, 100]} 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: 'rgb(100, 116, 139)' }}
                  width={25}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="rgb(59, 130, 246)" 
                  strokeWidth={3}
                  dot={{ fill: 'rgb(59, 130, 246)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}