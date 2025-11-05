import { JobStage } from '../types';
interface UseAppDataProps {
    currentStage: JobStage;
    selectedProject: string | null;
}
export declare function useAppData({ currentStage, selectedProject }: UseAppDataProps): {
    jobStages: Record<JobStage, import("../types").JobStageInfo>;
    workflowNodes: ({
        id: string;
        name: string;
        type: "data-source";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "improving";
        workload: "normal";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "improving";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "warning";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "stable";
        workload: "high";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "processing";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "human-review";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "output";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: never[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    })[] | ({
        id: string;
        name: string;
        type: "data-source";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "warning";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "stable";
        workload: "high";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "processing";
        status: "crisis";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "declining";
        workload: "overloaded";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "human-review";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "improving";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "output";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: never[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "processing";
        status: "warning";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "high";
        needsUpgrade: string;
        upgradeAgent: string;
    })[] | ({
        id: string;
        name: string;
        type: "data-source";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: string[];
        trend: "stable";
        workload: "high";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "warning";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "stable";
        workload: "high";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "improving";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "crisis";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "declining";
        workload: "overloaded";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "warning";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "declining";
        workload: "high";
        needsUpgrade: string;
        upgradeAgent: string;
    } | {
        id: string;
        name: string;
        type: "ai-agent";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy: string;
        };
        connections: string[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    } | {
        id: string;
        name: string;
        type: "output";
        status: "healthy";
        icon: any;
        position: {
            x: number;
            y: number;
        };
        outcomeDescription: string;
        specs: {
            throughput: string;
            queueSize: number;
            errorRate: string;
            accuracy?: undefined;
        };
        connections: never[];
        trend: "stable";
        workload: "normal";
        needsUpgrade?: undefined;
        upgradeAgent?: undefined;
    })[];
    isDemoMode: boolean;
    projects: Project[];
    agents: AIAgent[];
    loading: boolean;
    error: string | null;
};
export {};
//# sourceMappingURL=useAppData.d.ts.map