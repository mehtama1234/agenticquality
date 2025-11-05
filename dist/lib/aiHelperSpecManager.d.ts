import { AIHelperSpecification, SpecificationChange } from '../types/aiHelperSpecs';
export declare class AIHelperSpecManager {
    private specifications;
    /**
     * Creates a new AI Helper specification from layperson input
     */
    createFromNaturalLanguage(input: {
        description: string;
        userId: string;
        workflowContext?: any;
        examples?: string[];
    }): Promise<AIHelperSpecification>;
    /**
     * Allows an engineer to enhance a specification
     */
    enhanceSpecification(specId: string, engineerId: string, enhancements: {
        businessRefinements?: Partial<AIHelperSpecification['businessSpec']>;
        technicalSpec?: Partial<AIHelperSpecification['technicalSpec']>;
        testingEnhancements?: Partial<AIHelperSpecification['testingStrategy']>;
        comments?: string;
    }): Promise<AIHelperSpecification>;
    /**
     * Translates specification back to layperson-friendly summary
     */
    generateLaypersonSummary(spec: AIHelperSpecification): {
        whatItDoes: string;
        howItHelps: string;
        whenItHelps: string;
        whatItNeeds: string[];
        qualityExpectations: string[];
        engineerImprovements?: string[];
    };
    /**
     * Checks if engineer changes conflict with original intent
     */
    validateChangesAgainstIntent(spec: AIHelperSpecification, proposedChanges: SpecificationChange[]): {
        conflicts: string[];
        warnings: string[];
        approved: boolean;
    };
    private extractNameFromDescription;
    private generateUserStory;
    private extractSuccessCriteria;
    private extractConstraints;
    private translateToCapabilities;
    private inferInputs;
    private inferInputType;
    private inferOutputs;
    private inferOutputType;
    private generateQualityRequirements;
    private inferIntegrations;
    private generateHumanTriggers;
    private generateInitialUATTests;
    private assessChangeImpact;
    private translateCapabilitiesToPlainEnglish;
    private generateBenefitDescription;
    private generateUsageScenarios;
    private generateRequirementsSummary;
    private generateQualityExpectationsSummary;
    private generateEngineerImprovementsSummary;
    private checkConstraintViolations;
}
export declare const aiHelperSpecManager: AIHelperSpecManager;
//# sourceMappingURL=aiHelperSpecManager.d.ts.map