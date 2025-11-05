import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Play, 
  Pause, 
  Square, 
  Settings, 
  Trash2, 
  Edit, 
  Eye, 
  Star,
  GitCompare,
  BarChart3,
  DollarSign,
  Activity
} from 'lucide-react';

interface ModelActionsProps {
  selectedModels: string[];
  onStartEvaluation: (modelIds: string[]) => void;
  onCompareModels: (modelIds: string[]) => void;
  onViewDetails: (modelId: string) => void;
  onEditModel: (modelId: string) => void;
  onDeleteModel: (modelId: string) => void;
  onToggleFavorite: (modelId: string) => void;
  onConfigureModel: (modelId: string) => void;
  onViewCostAnalysis: (modelIds: string[]) => void;
  onViewPerformanceMetrics: (modelIds: string[]) => void;
}

export function ModelActions({
  selectedModels,
  onStartEvaluation,
  onCompareModels,
  onViewDetails,
  onEditModel,
  onDeleteModel,
  onToggleFavorite,
  onConfigureModel,
  onViewCostAnalysis,
  onViewPerformanceMetrics
}: ModelActionsProps) {
  const hasSelection = selectedModels.length > 0;
  const hasMultipleSelection = selectedModels.length > 1;
  const singleModel = selectedModels.length === 1 ? selectedModels[0] : null;

  return (
    <div className="space-y-4">
      {/* Bulk Actions */}
      {hasSelection && (
        <div className="flex items-center justify-between p-4 bg-[#0066CC]/5 border border-[#E5E7EB] rounded-lg">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[#0066CC] border-[#0066CC]">
              {selectedModels.length} model{selectedModels.length > 1 ? 's' : ''} selected
            </Badge>
          </div>
          
          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onStartEvaluation(selectedModels)}
              className="border-[#E5E7EB] hover:bg-[#059669]/5 hover:border-[#059669] hover:text-[#059669]"
            >
              <Play className="h-3 w-3 mr-1" />
              Start Evaluation
            </Button>
            
            {hasMultipleSelection && (
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onCompareModels(selectedModels)}
                className="border-[#E5E7EB] hover:bg-[#0066CC]/5 hover:border-[#0066CC] hover:text-[#0066CC]"
              >
                <GitCompare className="h-3 w-3 mr-1" />
                Compare
              </Button>
            )}
            
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onViewCostAnalysis(selectedModels)}
              className="border-[#E5E7EB] hover:bg-[#D97706]/5 hover:border-[#D97706] hover:text-[#D97706]"
            >
              <DollarSign className="h-3 w-3 mr-1" />
              Cost Analysis
            </Button>
            
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onViewPerformanceMetrics(selectedModels)}
              className="border-[#E5E7EB] hover:bg-[#059669]/5 hover:border-[#059669] hover:text-[#059669]"
            >
              <BarChart3 className="h-3 w-3 mr-1" />
              Metrics
            </Button>
          </div>
        </div>
      )}

      {/* Single Model Actions */}
      {singleModel && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button 
            variant="outline" 
            className="justify-start border-[#E5E7EB] hover:bg-[#0066CC]/5 hover:border-[#0066CC] hover:text-[#0066CC]"
            onClick={() => onViewDetails(singleModel)}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
          
          <Button 
            variant="outline" 
            className="justify-start border-[#E5E7EB] hover:bg-[#D97706]/5 hover:border-[#D97706] hover:text-[#D97706]"
            onClick={() => onEditModel(singleModel)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Model
          </Button>
          
          <Button 
            variant="outline" 
            className="justify-start border-[#E5E7EB] hover:bg-[#6B7280]/5 hover:border-[#6B7280] hover:text-[#6B7280]"
            onClick={() => onConfigureModel(singleModel)}
          >
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
          
          <Button 
            variant="outline" 
            className="justify-start border-[#E5E7EB] hover:bg-[#D97706]/5 hover:border-[#D97706] hover:text-[#D97706]"
            onClick={() => onToggleFavorite(singleModel)}
          >
            <Star className="h-4 w-4 mr-2" />
            Favorite
          </Button>
        </div>
      )}

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button 
          variant="outline" 
          className="p-4 h-auto justify-start border-[#E5E7EB] hover:bg-[#059669]/5 hover:border-[#059669]"
          onClick={() => {
            // Trigger quick evaluation for all active models
            // This would be implemented based on your needs
          }}
        >
          <div className="flex items-center gap-3 w-full">
            <div className="p-2 bg-[#059669]/10 rounded-lg">
              <Activity className="h-5 w-5 text-[#059669]" />
            </div>
            <div className="text-left flex-1">
              <div className="font-medium text-[#1A1A1A]">Quick Evaluation</div>
              <div className="text-xs text-[#6B7280]">Run standard tests on active models</div>
            </div>
          </div>
        </Button>

        <Button 
          variant="outline" 
          className="p-4 h-auto justify-start border-[#E5E7EB] hover:bg-[#0066CC]/5 hover:border-[#0066CC]"
          onClick={() => {
            // Trigger performance benchmark
          }}
        >
          <div className="flex items-center gap-3 w-full">
            <div className="p-2 bg-[#0066CC]/10 rounded-lg">
              <BarChart3 className="h-5 w-5 text-[#0066CC]" />
            </div>
            <div className="text-left flex-1">
              <div className="font-medium text-[#1A1A1A]">Performance Benchmark</div>
              <div className="text-xs text-[#6B7280]">Compare all models on key metrics</div>
            </div>
          </div>
        </Button>

        <Button 
          variant="outline" 
          className="p-4 h-auto justify-start border-[#E5E7EB] hover:bg-[#D97706]/5 hover:border-[#D97706]"
          onClick={() => {
            // Trigger cost optimization analysis
          }}
        >
          <div className="flex items-center gap-3 w-full">
            <div className="p-2 bg-[#D97706]/10 rounded-lg">
              <DollarSign className="h-5 w-5 text-[#D97706]" />
            </div>
            <div className="text-left flex-1">
              <div className="font-medium text-[#1A1A1A]">Cost Optimization</div>
              <div className="text-xs text-[#6B7280]">Find the best value models</div>
            </div>
          </div>
        </Button>
      </div>

      {/* Danger Zone */}
      {singleModel && (
        <div className="border border-[#DC2626]/20 rounded-lg p-4 bg-[#DC2626]/5">
          <h4 className="font-medium text-[#DC2626] mb-2">Danger Zone</h4>
          <p className="text-sm text-[#6B7280] mb-3">
            These actions cannot be undone. Please proceed with caution.
          </p>
          <Button 
            variant="outline" 
            size="sm"
            className="border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626] hover:text-[#FFFFFF]"
            onClick={() => onDeleteModel(singleModel)}
          >
            <Trash2 className="h-3 w-3 mr-2" />
            Delete Model
          </Button>
        </div>
      )}
    </div>
  );
}