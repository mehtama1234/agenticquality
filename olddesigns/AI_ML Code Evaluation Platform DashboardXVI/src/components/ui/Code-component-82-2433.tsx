import { Card, CardContent } from './card';
import { Button } from './button';
import { Badge } from './badge';
import { Brain, Check, X } from 'lucide-react';

interface MobileTableItem {
  id: string;
  name: string;
  success: string;
  secure: boolean;
  cost: string;
  speed: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface MobileTableProps {
  items: MobileTableItem[];
  title?: string;
}

export function MobileTable({ items, title }: MobileTableProps) {
  return (
    <div className="md:hidden space-y-4">
      {title && (
        <h3 className="text-[16px] font-medium text-[#1A1A1A] px-4">
          {title}
        </h3>
      )}
      
      <div className="space-y-3 px-4">
        {items.map((item) => (
          <Card key={item.id} className="bg-white border border-[#E5E7EB] shadow-none">
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Header with icon and name */}
                <div className="flex items-center gap-3">
                  <Brain className="h-5 w-5 text-[#0066CC]" />
                  <h4 className="text-[16px] font-medium text-[#1A1A1A]">
                    {item.name}
                  </h4>
                </div>
                
                {/* Metrics */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] text-[#6B7280]">Success:</span>
                    <span className="text-[14px] font-medium text-[#1A1A1A]">
                      {item.success}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] text-[#6B7280]">Secure:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-medium text-[#1A1A1A]">
                        {item.secure ? 'Yes' : 'No'}
                      </span>
                      {item.secure ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] text-[#6B7280]">Cost:</span>
                    <span className="text-[14px] font-medium text-[#1A1A1A]">
                      {item.cost}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] text-[#6B7280]">Speed:</span>
                    <span className="text-[14px] font-medium text-[#1A1A1A]">
                      {item.speed}
                    </span>
                  </div>
                </div>
                
                {/* Action button */}
                {item.action && (
                  <Button
                    onClick={item.action.onClick}
                    className="w-full bg-[#0066CC] hover:bg-[#0052A3] text-white text-[14px] h-11"
                  >
                    {item.action.label} →
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Desktop table remains unchanged - this is for responsive display
export function ResponsiveTable({ items, title }: MobileTableProps) {
  return (
    <div>
      {/* Desktop table */}
      <div className="hidden md:block">
        {title && (
          <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
            {title}
          </h3>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="text-left py-3 px-4 text-[14px] font-medium text-[#6B7280]">Model</th>
                <th className="text-left py-3 px-4 text-[14px] font-medium text-[#6B7280]">Success</th>
                <th className="text-left py-3 px-4 text-[14px] font-medium text-[#6B7280]">Secure</th>
                <th className="text-left py-3 px-4 text-[14px] font-medium text-[#6B7280]">Cost</th>
                <th className="text-left py-3 px-4 text-[14px] font-medium text-[#6B7280]">Speed</th>
                <th className="text-left py-3 px-4 text-[14px] font-medium text-[#6B7280]">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-[#0066CC]" />
                      <span className="text-[14px] font-medium text-[#1A1A1A]">
                        {item.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[14px] text-[#1A1A1A]">{item.success}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] text-[#1A1A1A]">
                        {item.secure ? 'Yes' : 'No'}
                      </span>
                      {item.secure ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[14px] text-[#1A1A1A]">{item.cost}</td>
                  <td className="py-3 px-4 text-[14px] text-[#1A1A1A]">{item.speed}</td>
                  <td className="py-3 px-4">
                    {item.action && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={item.action.onClick}
                        className="border-[#E5E7EB] text-[#0066CC] hover:bg-[#F9FAFB] text-[14px]"
                      >
                        {item.action.label}
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Mobile cards */}
      <MobileTable items={items} title={title} />
    </div>
  );
}