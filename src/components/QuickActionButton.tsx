import { LucideIcon } from 'lucide-react';

interface QuickActionButtonProps {
  icon: LucideIcon;
  label: string;
  color?: 'primary' | 'accent' | 'secondary';
  onClick: () => void;
}

export function QuickActionButton({ 
  icon: Icon, 
  label, 
  color = 'primary', 
  onClick 
}: QuickActionButtonProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20',
    accent: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    secondary: 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center
        w-full h-20 rounded-lg border
        ${colorClasses[color]}
        hover:shadow-sm active:scale-95
        transition-all duration-150
        p-2
      `}
    >
      <div className="mb-1">
        <Icon size={20} strokeWidth={2} />
      </div>
      <span className="text-xs font-medium text-center">{label}</span>
    </button>
  );
}