import { ReactNode } from 'react';

interface MobileContainerProps {
  children: ReactNode;
  className?: string;
}

export function MobileContainer({ children, className = '' }: MobileContainerProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className={`w-[375px] h-[812px] bg-white rounded-[32px] overflow-hidden shadow-2xl relative ${className}`}>
        {/* Status bar */}
        <div className="h-[44px] flex items-center justify-between px-6 pt-2">
          <span className="text-sm font-medium">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-[18px] h-[10px] border border-black rounded-sm">
              <div className="w-[14px] h-[6px] bg-black rounded-[1px] m-[1px]"></div>
            </div>
          </div>
        </div>
        
        {/* App content */}
        <div className="h-[calc(812px-44px)] overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
}