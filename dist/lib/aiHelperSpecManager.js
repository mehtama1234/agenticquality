"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiHelperSpecManager = exports.AIHelperSpecManager = void 0;
class AIHelperSpecManager {
    constructor() {
        this.specifications = new Map();
    }
    /**
     * Creates a new AI Helper specification from layperson input
     */
    async createFromNaturalLanguage(input) {
        const spec = {
            id: `spec-${Date.now()}`,
            name: this.extractNameFromDescription(input.description),
            version: 1,
            status: 'draft',
            originalIntent: {
                description: input.description,
                userStory: this.generateUserStory(input.description),
                successCriteria: this.extractSuccessCriteria(input.description),
                constraints: this.extractConstraints(input.description),
                createdBy: input.userId,
                createdAt: new Date()
            },
            businessSpec: {
                capabilities: await this.translateToCapabilities(input.description, input.workflowContext),
                expectedInputs: this.inferInputs(input.description, input.examples),
                expectedOutputs: this.inferOutputs(input.description),
                qualityRequirements: this.generateQualityRequirements(input.description),
                integrationPoints: this.inferIntegrations(input.workflowContext),
                humanInTheLoopTriggers: this.generateHumanTriggers(input.description)
            },
            technicalSpec: {
            // Initially empty - to be filled by engineers
            },
            collaborationHistory: [{
                    id: `event-${Date.now()}`,
                    type: 'created',
                    timestamp: new Date(),
                    userId: input.userId,
                    userType: 'layperson',
                    description: 'AI Helper specification created from natural language description'
                }],
            currentAssignments: [{
                    userId: input.userId,
                    role: 'owner',
                    permissions: [
                        { action: 'read', scope: 'all' },
                        { action: 'edit-business', scope: 'business-spec' },
                        { action: 'approve', scope: 'business-spec' }
                    ],
                    assignedAt: new Date(),
                    status: 'active'
                }],
            approvalStatus: {
                businessApproval: { required: true, approved: false },
                technicalApproval: { required: false, approved: false },
                stakeholderApproval: { required: false, approved: false }
            },
            testingStrategy: {
                unitTests: [],
                integrationTests: [],
                userAcceptanceTests: this.generateInitialUATTests(input.description),
                performanceTests: [],
                edgeCaseTests: []
            },
            changeLog: [{
                    version: 1,
                    timestamp: new Date(),
                    author: input.userId,
                    authorType: 'layperson',
                    summary: 'Initial specification created',
                    changes: [],
                    breakingChanges: false
                }]
        };
        this.specifications.set(spec.id, spec);
        return spec;
    }
    /**
     * Allows an engineer to enhance a specification
     */
    async enhanceSpecification(specId, engineerId, enhancements) {
        const spec = this.specifications.get(specId);
        if (!spec)
            throw new Error('Specification not found');
        const changes = [];
        const updatedSpec = { ...spec };
        // Track changes to business spec
        if (enhancements.businessRefinements) {
            Object.entries(enhancements.businessRefinements).forEach(([key, newValue]) => {
                const oldValue = spec.businessSpec[key];
                if (JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
                    changes.push({
                        field: `businessSpec.${key}`,
                        oldValue,
                        newValue,
                        reason: enhancements.comments || 'Engineer enhancement',
                        impact: this.assessChangeImpact(key, oldValue, newValue),
                        category: 'enhancement'
                    });
                }
            });
            updatedSpec.businessSpec = {
                ...updatedSpec.businessSpec,
                ...enhancements.businessRefinements
            };
        }
        // Add technical specifications
        if (enhancements.technicalSpec) {
            updatedSpec.technicalSpec = {
                ...updatedSpec.technicalSpec,
                ...enhancements.technicalSpec
            };
            changes.push({
                field: 'technicalSpec',
                oldValue: spec.technicalSpec,
                newValue: updatedSpec.technicalSpec,
                reason: 'Technical implementation details added',
                impact: 'high',
                category: 'enhancement'
            });
        }
        // Enhance testing strategy
        if (enhancements.testingEnhancements) {
            updatedSpec.testingStrategy = {
                ...updatedSpec.testingStrategy,
                ...enhancements.testingEnhancements
            };
        }
        // Update collaboration history
        const collaborationEvent = {
            id: `event-${Date.now()}`,
            type: 'modified',
            timestamp: new Date(),
            userId: engineerId,
            userType: 'engineer',
            description: 'Specification enhanced by engineer',
            changes,
            comments: enhancements.comments
        };
        updatedSpec.collaborationHistory.push(collaborationEvent);
        updatedSpec.version += 1;
        // Add engineer assignment if not already assigned
        const engineerAssignment = updatedSpec.currentAssignments.find(a => a.userId === engineerId);
        if (!engineerAssignment) {
            updatedSpec.currentAssignments.push({
                userId: engineerId,
                role: 'engineer',
                permissions: [
                    { action: 'read', scope: 'all' },
                    { action: 'edit-technical', scope: 'technical-spec' },
                    { action: 'edit-business', scope: 'business-spec' }
                ],
                assignedAt: new Date(),
                status: 'active'
            });
        }
        // Update change log
        updatedSpec.changeLog.push({
            version: updatedSpec.version,
            timestamp: new Date(),
            author: engineerId,
            authorType: 'engineer',
            summary: 'Engineer enhancements applied',
            changes,
            breakingChanges: changes.some(c => c.impact === 'high')
        });
        this.specifications.set(specId, updatedSpec);
        return updatedSpec;
    }
    /**
     * Translates specification back to layperson-friendly summary
     */
    generateLaypersonSummary(spec) {
        return {
            whatItDoes: this.translateCapabilitiesToPlainEnglish(spec.businessSpec.capabilities),
            howItHelps: this.generateBenefitDescription(spec),
            whenItHelps: this.generateUsageScenarios(spec),
            whatItNeeds: this.generateRequirementsSummary(spec),
            qualityExpectations: this.generateQualityExpectationsSummary(spec),
            engineerImprovements: this.generateEngineerImprovementsSummary(spec)
        };
    }
    /**
     * Checks if engineer changes conflict with original intent
     */
    validateChangesAgainstIntent(spec, proposedChanges) {
        const conflicts = [];
        const warnings = [];
        // Check if changes maintain original success criteria
        const originalCriteria = spec.originalIntent.successCriteria;
        const hasCapabilityChanges = proposedChanges.some(c => c.field.includes('capabilities'));
        if (hasCapabilityChanges) {
            // Validate that core capabilities still align with success criteria
            const currentCapabilities = spec.businessSpec.capabilities.map(c => c.name.toLowerCase());
            const missingCriteria = originalCriteria.filter(criteria => !currentCapabilities.some(cap => criteria.toLowerCase().includes(cap)));
            if (missingCriteria.length > 0) {
                conflicts.push(`Changes may not meet original success criteria: ${missingCriteria.join(', ')}`);
            }
        }
        // Check constraint violations
        const constraintViolations = this.checkConstraintViolations(spec, proposedChanges);
        conflicts.push(...constraintViolations);
        // Generate warnings for significant changes
        const highImpactChanges = proposedChanges.filter(c => c.impact === 'high');
        if (highImpactChanges.length > 0) {
            warnings.push(`${highImpactChanges.length} high-impact changes detected - review carefully`);
        }
        return {
            conflicts,
            warnings,
            approved: conflicts.length === 0
        };
    }
    // Private helper methods
    extractNameFromDescription(description) {
        // Simple extraction logic - could be enhanced with NLP
        const words = description.split(' ').slice(0, 4);
        return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') + ' Helper';
    }
    generateUserStory(description) {
        return `As a user, I want ${description.toLowerCase()} so that I can improve my workflow efficiency.`;
    }
    extractSuccessCriteria(description) {
        // Pattern matching for success indicators
        const criteria = [];
        if (description.includes('detect') || description.includes('identify')) {
            criteria.push('Accurately identifies target items or conditions');
        }
        if (description.includes('fast') || description.includes('quick')) {
            criteria.push('Processes requests quickly without delays');
        }
        if (description.includes('accurate') || description.includes('precise')) {
            criteria.push('Provides reliable and accurate results');
        }
        return criteria.length > 0 ? criteria : ['Fulfills the described functionality effectively'];
    }
    extractConstraints(description) {
        const constraints = [];
        if (description.includes('confidential') || description.includes('private')) {
            constraints.push('Must maintain data privacy and confidentiality');
        }
        if (description.includes('real-time') || description.includes('immediate')) {
            constraints.push('Must provide near real-time responses');
        }
        return constraints;
    }
    async translateToCapabilities(description, context) {
        // This would use ML/NLP to map descriptions to capabilities
        // For now, using rule-based approach
        const capabilities = [];
        if (description.includes('image') || description.includes('photo') || description.includes('visual')) {
            capabilities.push({
                id: 'vision-analysis',
                name: 'Visual Analysis',
                description: 'Analyzes images and visual content',
                type: 'vision',
                complexity: 'moderate',
                confidence: 0.85,
                estimatedEffort: '2-3 weeks',
                prerequisites: ['Image processing pipeline', 'Training data'],
                risks: ['Image quality variations', 'Lighting conditions']
            });
        }
        if (description.includes('text') || description.includes('document') || description.includes('language')) {
            capabilities.push({
                id: 'text-processing',
                name: 'Text Processing',
                description: 'Processes and understands text content',
                type: 'language',
                complexity: 'simple',
                confidence: 0.9,
                estimatedEffort: '1-2 weeks',
                prerequisites: ['Text corpus', 'Language models'],
                risks: ['Ambiguous language', 'Domain-specific terminology']
            });
        }
        return capabilities;
    }
    inferInputs(description, examples) {
        // Infer input types from description and examples
        return [{
                name: 'Primary Input',
                type: this.inferInputType(description),
                format: ['standard formats'],
                constraints: [],
                examples: examples || [],
                volume: { daily: 100, peak: 500, growth: 'moderate' }
            }];
    }
    inferInputType(description) {
        if (description.includes('image') || description.includes('photo'))
            return 'image';
        if (description.includes('document') || description.includes('file'))
            return 'document';
        if (description.includes('text') || description.includes('message'))
            return 'text';
        return 'structured-data';
    }
    inferOutputs(description) {
        return [{
                name: 'Analysis Result',
                type: this.inferOutputType(description),
                format: 'JSON',
                confidenceRequired: 0.8,
                humanReviewTriggers: ['Low confidence', 'Edge cases'],
                examples: []
            }];
    }
    inferOutputType(description) {
        if (description.includes('classify') || description.includes('category'))
            return 'classification';
        if (description.includes('extract') || description.includes('find'))
            return 'extraction';
        if (description.includes('decide') || description.includes('recommend'))
            return 'decision';
        return 'score';
    }
    generateQualityRequirements(description) {
        return [
            {
                metric: 'accuracy',
                target: 0.9,
                minimum: 0.8,
                measurementMethod: 'Test dataset validation',
                priority: 'critical'
            }
        ];
    }
    inferIntegrations(context) {
        // Infer from workflow context
        return context ? [] : [];
    }
    generateHumanTriggers(description) {
        return [
            {
                condition: 'Confidence below 80%',
                action: 'review',
                description: 'Human review required for uncertain cases',
                estimatedFrequency: '10-15% of cases'
            }
        ];
    }
    generateInitialUATTests(description) {
        return [
            {
                id: 'uat-1',
                name: 'Basic Functionality Test',
                description: 'Verify the AI helper performs its core function as described',
                input: 'Sample input based on description',
                expectedOutput: 'Expected result matching success criteria',
                acceptanceCriteria: ['Produces expected output', 'Completes within reasonable time'],
                priority: 'critical'
            }
        ];
    }
    assessChangeImpact(field, oldValue, newValue) {
        if (field.includes('capabilities'))
            return 'high';
        if (field.includes('quality'))
            return 'medium';
        return 'low';
    }
    translateCapabilitiesToPlainEnglish(capabilities) {
        return capabilities.map(c => c.description).join(', ');
    }
    generateBenefitDescription(spec) {
        return `This AI helper will help you ${spec.originalIntent.description.toLowerCase()} more efficiently and accurately.`;
    }
    generateUsageScenarios(spec) {
        return 'This helper activates when ' + spec.businessSpec.humanInTheLoopTriggers.map(t => t.condition.toLowerCase()).join(' or ');
    }
    generateRequirementsSummary(spec) {
        return spec.businessSpec.expectedInputs.map(input => `${input.name} (${input.type})`);
    }
    generateQualityExpectationsSummary(spec) {
        return spec.businessSpec.qualityRequirements.map(req => `${req.metric}: ${(req.target * 100).toFixed(0)}% target`);
    }
    generateEngineerImprovementsSummary(spec) {
        const engineerEvents = spec.collaborationHistory.filter(e => e.userType === 'engineer');
        if (engineerEvents.length === 0)
            return undefined;
        return engineerEvents.map(event => event.description);
    }
    checkConstraintViolations(spec, changes) {
        // Check if changes violate original constraints
        return [];
    }
}
exports.AIHelperSpecManager = AIHelperSpecManager;
exports.aiHelperSpecManager = new AIHelperSpecManager();
//# sourceMappingURL=aiHelperSpecManager.js.map