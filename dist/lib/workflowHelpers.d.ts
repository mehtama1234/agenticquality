import { AIAgentConfig } from '../types';
export declare const getNodeColors: (status: string, type: string) => {
    gradient: string;
    border: string;
};
export declare const getStatusIcon: (status: string) => import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
export declare const getWorkloadIndicator: (workload: string) => "w-1.5 h-1.5 bg-green-400 rounded-full" | "w-1.5 h-1.5 bg-amber-400 rounded-full" | "w-1.5 h-1.5 bg-orange-500 rounded-full" | "w-1.5 h-1.5 bg-gray-300 rounded-full";
export declare const getTrendIcon: (trend: string) => import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
export declare const getPredictedPerformance: (agentConfig: AIAgentConfig) => {
    accuracy: number;
    speed: string;
    humanReviews: number;
};
export declare const getDomainIcon: (domain: string) => import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
export declare const getWorkflowDetails: (selectedProject: string | null) => {
    title: string;
    subtitle: string;
    workflow: string;
};
//# sourceMappingURL=workflowHelpers.d.ts.map