#!/usr/bin/env python3
"""
Client-Agnostic Pattern Extraction for Data Annotation Services
Extracts reusable patterns from client guidelines while maintaining customization capability
"""

from typing import Dict, List, Any, Optional, Union
from dataclasses import dataclass, field
from datetime import datetime
import json

# ============================================================================
# PATTERN ABSTRACTION MODELS
# ============================================================================

@dataclass
class LaymanDescription:
    """Converts technical terms to everyday language"""
    technical_term: str
    layman_term: str
    everyday_example: str
    why_it_matters: str

@dataclass
class UseCasePattern:
    """
    Generic use case extracted from client guidelines
    """
    pattern_id: str
    pattern_name: str  # "professional_email_response", "technical_documentation", etc.
    domain: str  # "communication", "content_creation", "data_extraction"
    description: str

    # LAYMAN-FRIENDLY DESCRIPTIONS (Key for client communication!)
    friendly_name: str  # "Email Writing Helper", "Document Creator", etc.
    business_description: str  # "Helps people write professional emails faster"
    everyday_analogy: str  # "Like having a professional writer on your team"
    client_value_proposition: str  # "Get 3x faster email responses with 98% quality"

    # Abstract requirements (client-agnostic)
    input_types: List[str]  # ["email_text", "context_metadata"]
    output_types: List[str]  # ["response_text", "quality_scores"]
    constraints: Dict[str, Any]  # {"word_count": {"min": 150, "max": 500}}

    # Quality dimensions (universal)
    quality_dimensions: List[str]  # ["appropriateness", "completeness", "professionalism"]

    # Workflow pattern (reusable)
    workflow_stages: List[str]  # ["analyze", "generate", "validate"]

    # Complexity indicators
    complexity_level: str  # "simple", "medium", "complex"
    estimated_time_baseline: int  # minutes without AI assistance

    # Usage tracking
    client_usage_count: int = 0
    success_rate: float = 0.0

    # Pattern evolution
    created_from_guidelines: List[str] = field(default_factory=list)
    version: str = "1.0.0"

@dataclass
class WorkflowTemplate:
    """
    Reusable workflow template extracted from guidelines
    """
    template_id: str
    template_name: str
    use_case_patterns: List[str]  # Which patterns this serves

    # LAYMAN-FRIENDLY DESCRIPTIONS
    friendly_name: str  # "Email Writing Process", "Document Creation Flow"
    simple_explanation: str  # "3-step process to create professional emails"
    step_by_step_description: str  # "Read email → Write response → Check quality"
    business_benefit: str  # "Reduces email writing time by 70%"

    # Stage definitions (generic)
    stages: List[Dict[str, Any]]

    # Agent requirements (capability-based, not implementation-specific)
    required_capabilities: List[str]

    # Quality gates (parameterizable)
    quality_gates: List[Dict[str, Any]]

    # Performance characteristics
    expected_time_reduction: float  # 0.0 to 1.0
    parallel_execution_possible: bool

    # Customization points
    customization_parameters: Dict[str, Any]

@dataclass
class QualityRubricTemplate:
    """
    Generic quality rubric that can be customized per client
    """
    rubric_id: str
    rubric_name: str
    applicable_patterns: List[str]

    # LAYMAN-FRIENDLY DESCRIPTIONS
    friendly_name: str  # "Email Quality Scorecard", "Writing Standards Checklist"
    simple_explanation: str  # "Measures how good the email response is"
    what_it_checks: List[str]  # ["Professional tone", "All questions answered", "No spelling errors"]
    why_it_matters: str  # "Ensures clients get high-quality responses every time"

    # Dimensions with weights (customizable)
    dimensions: List[Dict[str, Any]]

    # Validation rules (parameterizable)
    validation_rules: List[Dict[str, Any]]

    # Measurement approach
    measurement_type: str  # "automated", "human", "hybrid"
    automation_percentage: float

@dataclass
class AgentCapabilityRequirement:
    """
    Abstract capability requirements (not specific implementations)
    """
    capability_id: str
    capability_name: str
    category: str  # "analysis", "generation", "validation", "orchestration"

    # LAYMAN-FRIENDLY DESCRIPTIONS
    friendly_name: str  # "Email Reader", "Response Writer", "Quality Checker"
    everyday_job: str  # "Like a secretary who reads emails and tells you what they're about"
    what_it_does: List[str]  # ["Reads email content", "Identifies sender mood", "Finds key questions"]
    business_value: str  # "Saves 10 minutes per email by understanding it instantly"

    # Functional requirements
    input_format: str
    output_format: str
    processing_type: str  # "real_time", "batch", "streaming"

    # Performance requirements
    accuracy_threshold: float
    latency_requirement: int  # milliseconds
    throughput_requirement: int  # requests per minute

    # Domain adaptability
    domain_agnostic: bool
    customization_complexity: str  # "low", "medium", "high"

# ============================================================================
# LAYMAN TRANSLATION LAYER (From our backend analysis)
# ============================================================================

class LaymanTranslatorForPatternStorage:
    """
    Translates technical patterns to business-friendly descriptions
    Essential for client communication and pattern discovery
    """

    def __init__(self):
        self.translations = {
            # Core system concepts
            "AI Agent": LaymanDescription(
                technical_term="AI Agent",
                layman_term="Smart Assistant",
                everyday_example="Like a specialist doctor who only handles specific problems",
                why_it_matters="Each assistant is an expert at one thing, making them very good at their job"
            ),
            "Workflow Pipeline": LaymanDescription(
                technical_term="Workflow Pipeline",
                layman_term="Step-by-Step Process",
                everyday_example="Like an assembly line where each station does one specific task",
                why_it_matters="Ensures nothing gets missed and everything happens in the right order"
            ),
            "Quality Rubric": LaymanDescription(
                technical_term="Quality Rubric",
                layman_term="Quality Scorecard",
                everyday_example="Like a report card that shows how well each part was done",
                why_it_matters="Helps us know if the work meets standards before sending to client"
            ),

            # Use case patterns
            "professional_email_response": LaymanDescription(
                technical_term="Professional Email Response Pattern",
                layman_term="Email Writing Helper",
                everyday_example="Like having a professional writer on your team who specializes in business emails",
                why_it_matters="Reduces email writing time by 70% while maintaining professional quality"
            ),
            "document_creation": LaymanDescription(
                technical_term="Document Creation Pattern",
                layman_term="Document Writing Assistant",
                everyday_example="Like having an expert editor who knows exactly how documents should be structured",
                why_it_matters="Ensures consistent, high-quality documents that meet client standards"
            ),
            "data_classification": LaymanDescription(
                technical_term="Data Classification Pattern",
                layman_term="Information Sorter",
                everyday_example="Like having a librarian who can instantly categorize any information",
                why_it_matters="Organizes data 5x faster than manual sorting with 95% accuracy"
            ),

            # Agent capabilities
            "context_analysis": LaymanDescription(
                technical_term="Context Analysis",
                layman_term="Situation Reader",
                everyday_example="Like reading the room before speaking at a meeting",
                why_it_matters="Ensures responses are appropriate for the specific situation"
            ),
            "text_generation": LaymanDescription(
                technical_term="Text Generation",
                layman_term="Professional Writer",
                everyday_example="Like having a skilled writer who can create content on demand",
                why_it_matters="Produces high-quality text faster than human writers"
            ),
            "quality_validation": LaymanDescription(
                technical_term="Quality Validation",
                layman_term="Quality Inspector",
                everyday_example="Like having a proofreader who catches every mistake",
                why_it_matters="Ensures work meets client standards before delivery"
            )
        }

    def translatePattern(self, technical_pattern: str) -> LaymanDescription:
        """Get business-friendly description of technical pattern"""
        return self.translations.get(technical_pattern, LaymanDescription(
            technical_term=technical_pattern,
            layman_term=technical_pattern.replace('_', ' ').title(),
            everyday_example="Specialized tool for this type of work",
            why_it_matters="Helps deliver better results to clients"
        ))

    def createBusinessValueProposition(self, pattern_type: str, performance_metrics: Dict[str, Any]) -> str:
        """Create client-facing value proposition"""
        base_translation = self.translatePattern(pattern_type)

        time_reduction = performance_metrics.get('time_reduction', 0.7)
        quality_score = performance_metrics.get('quality_score', 0.9)

        return f"{base_translation.layman_term}: {int(time_reduction * 100)}% faster delivery with {int(quality_score * 100)}% quality standard"

# ============================================================================
# PATTERN EXTRACTION ENGINE
# ============================================================================

class ClientAgnosticPatternExtractor:
    """
    Extracts reusable patterns from client-specific guidelines
    WITH LAYMAN-FRIENDLY STORAGE for business communication
    """

    def __init__(self):
        self.pattern_library = {
            "use_cases": {},
            "workflows": {},
            "quality_rubrics": {},
            "agent_capabilities": {}
        }

        # Known patterns for matching
        self.known_patterns = self._initializeKnownPatterns()

        # Layman translator for business descriptions
        self.translator = LaymanTranslatorForPatternStorage()

    def extractPatternsFromClientGuideline(
        self,
        guideline_path: str,
        client_id: str,
        guideline_metadata: Dict[str, Any]
    ) -> Dict[str, List[str]]:
        """
        Extract client-agnostic patterns from specific guideline

        Returns:
            Dictionary mapping pattern types to extracted pattern IDs
        """

        # 1. Parse guideline content
        guideline_content = self._parseGuidelineDocument(guideline_path)

        # 2. Identify use case pattern
        use_case = self._extractUseCasePattern(
            guideline_content,
            client_id,
            guideline_metadata
        )

        # 3. Extract workflow template
        workflow = self._extractWorkflowTemplate(
            guideline_content,
            use_case.pattern_id
        )

        # 4. Extract quality rubrics
        quality_rubrics = self._extractQualityRubrics(
            guideline_content,
            use_case.pattern_id
        )

        # 5. Extract agent capabilities
        agent_capabilities = self._extractAgentCapabilities(
            guideline_content,
            workflow.template_id
        )

        # 6. Store patterns in library
        pattern_ids = self._storePatternsInLibrary(
            use_case, workflow, quality_rubrics, agent_capabilities
        )

        # 7. Update pattern usage statistics
        self._updatePatternUsage(pattern_ids, client_id)

        return pattern_ids

    def _extractUseCasePattern(
        self,
        content: Dict[str, Any],
        client_id: str,
        metadata: Dict[str, Any]
    ) -> UseCasePattern:
        """
        Extract generic use case pattern from client-specific content
        WITH LAYMAN-FRIENDLY DESCRIPTIONS for business communication
        """

        # Analyze content to determine pattern
        pattern_name = self._determinePatternName(content)
        domain = self._extractDomain(content)

        # GET LAYMAN-FRIENDLY DESCRIPTIONS using our translator
        layman_desc = self.translator.translatePattern(pattern_name)

        # Extract abstract requirements
        input_types = self._identifyInputTypes(content)
        output_types = self._identifyOutputTypes(content)
        constraints = self._extractConstraints(content)

        # Map to quality dimensions
        quality_dimensions = self._mapQualityDimensions(content)

        # Identify workflow stages
        workflow_stages = self._identifyWorkflowStages(content)

        # Assess complexity
        complexity = self._assessComplexity(content)
        baseline_time = self._estimateBaselineTime(content, complexity)

        # Calculate performance metrics for value proposition
        performance_metrics = {
            "time_reduction": 0.72,  # From our email analysis: 72% reduction
            "quality_score": 0.95,   # 95% quality target
            "throughput_increase": 3.5  # 3.5x more emails per day
        }

        use_case = UseCasePattern(
            pattern_id=f"{domain}_{pattern_name}_{datetime.now().strftime('%Y%m%d')}",
            pattern_name=pattern_name,
            domain=domain,
            description=self._generateGenericDescription(pattern_name, domain),

            # LAYMAN-FRIENDLY FIELDS (Key for client presentations!)
            friendly_name=layman_desc.layman_term,
            business_description=layman_desc.why_it_matters,
            everyday_analogy=layman_desc.everyday_example,
            client_value_proposition=self.translator.createBusinessValueProposition(
                pattern_name, performance_metrics
            ),

            input_types=input_types,
            output_types=output_types,
            constraints=constraints,
            quality_dimensions=quality_dimensions,
            workflow_stages=workflow_stages,
            complexity_level=complexity,
            estimated_time_baseline=baseline_time,
            created_from_guidelines=[f"{client_id}_{metadata.get('guideline_name', 'unknown')}"]
        )

        return use_case

    def _extractWorkflowTemplate(
        self,
        content: Dict[str, Any],
        use_case_pattern_id: str
    ) -> WorkflowTemplate:
        """
        Extract reusable workflow template
        """

        # Parse workflow stages from content
        stages = []
        stage_descriptions = content.get('workflow_stages', [])

        for i, stage_desc in enumerate(stage_descriptions):
            stage = {
                "order": i + 1,
                "name": self._normalizestageName(stage_desc),
                "description": self._genericizeStageDescription(stage_desc),
                "inputs": self._extractStageInputs(stage_desc),
                "outputs": self._extractStageOutputs(stage_desc),
                "quality_checks": self._extractStageQualityChecks(stage_desc),
                "customization_points": self._identifyCustomizationPoints(stage_desc)
            }
            stages.append(stage)

        # Extract capability requirements
        required_capabilities = self._extractCapabilityRequirements(content)

        # Extract quality gates
        quality_gates = self._extractQualityGates(content)

        # Estimate performance characteristics
        time_reduction = self._estimateTimeReduction(content)
        parallel_possible = self._assessParallelizability(stages)

        # Identify customization parameters
        customization_params = self._identifyCustomizationParameters(content)

        template = WorkflowTemplate(
            template_id=f"workflow_{use_case_pattern_id}",
            template_name=f"Workflow for {use_case_pattern_id}",
            use_case_patterns=[use_case_pattern_id],
            stages=stages,
            required_capabilities=required_capabilities,
            quality_gates=quality_gates,
            expected_time_reduction=time_reduction,
            parallel_execution_possible=parallel_possible,
            customization_parameters=customization_params
        )

        return template

    def _extractQualityRubrics(
        self,
        content: Dict[str, Any],
        use_case_pattern_id: str
    ) -> List[QualityRubricTemplate]:
        """
        Extract generic quality rubric templates
        """

        rubrics = []
        rubric_sections = content.get('quality_requirements', [])

        for rubric_data in rubric_sections:
            # Genericize rubric name
            rubric_name = self._genericizeRubricName(rubric_data.get('name', ''))

            # Extract dimensions with parameterizable weights
            dimensions = []
            for dim in rubric_data.get('dimensions', []):
                dimension = {
                    "name": self._genericizeDimensionName(dim.get('name', '')),
                    "description": self._genericizeDescription(dim.get('description', '')),
                    "weight": dim.get('weight', 0.2),  # Default weight
                    "scale": dim.get('scale', '1-5'),
                    "measurement": self._determineMeasurementMethod(dim),
                    "customizable": True
                }
                dimensions.append(dimension)

            # Extract validation rules
            validation_rules = self._extractValidationRules(rubric_data)

            # Determine automation level
            automation_pct = self._assessAutomationPotential(rubric_data)

            rubric = QualityRubricTemplate(
                rubric_id=f"rubric_{rubric_name}_{use_case_pattern_id}",
                rubric_name=rubric_name,
                applicable_patterns=[use_case_pattern_id],
                dimensions=dimensions,
                validation_rules=validation_rules,
                measurement_type="hybrid",  # Most annotation tasks are hybrid
                automation_percentage=automation_pct
            )

            rubrics.append(rubric)

        return rubrics

    def _extractAgentCapabilities(
        self,
        content: Dict[str, Any],
        workflow_template_id: str
    ) -> List[AgentCapabilityRequirement]:
        """
        Extract abstract agent capability requirements
        """

        capabilities = []

        # Analyze workflow stages to infer capabilities
        for stage in content.get('workflow_stages', []):
            stage_capabilities = self._inferCapabilitiesFromStage(stage)
            capabilities.extend(stage_capabilities)

        # Analyze quality requirements to infer validation capabilities
        for rubric in content.get('quality_requirements', []):
            validation_capabilities = self._inferValidationCapabilities(rubric)
            capabilities.extend(validation_capabilities)

        # Remove duplicates and genericize
        unique_capabilities = []
        seen_names = set()

        for cap in capabilities:
            generic_cap = self._genericizeCapability(cap)
            if generic_cap.capability_name not in seen_names:
                unique_capabilities.append(generic_cap)
                seen_names.add(generic_cap.capability_name)

        return unique_capabilities

    def _storePatternsInLibrary(
        self,
        use_case: UseCasePattern,
        workflow: WorkflowTemplate,
        rubrics: List[QualityRubricTemplate],
        capabilities: List[AgentCapabilityRequirement]
    ) -> Dict[str, List[str]]:
        """
        Store extracted patterns in reusable library
        """

        # Store or merge with existing patterns
        self.pattern_library["use_cases"][use_case.pattern_id] = use_case
        self.pattern_library["workflows"][workflow.template_id] = workflow

        rubric_ids = []
        for rubric in rubrics:
            self.pattern_library["quality_rubrics"][rubric.rubric_id] = rubric
            rubric_ids.append(rubric.rubric_id)

        capability_ids = []
        for capability in capabilities:
            self.pattern_library["agent_capabilities"][capability.capability_id] = capability
            capability_ids.append(capability.capability_id)

        return {
            "use_cases": [use_case.pattern_id],
            "workflows": [workflow.template_id],
            "quality_rubrics": rubric_ids,
            "agent_capabilities": capability_ids
        }

    # ========================================================================
    # PATTERN MATCHING AND REUSE
    # ========================================================================

    def findSimilarPatterns(
        self,
        new_guideline_content: Dict[str, Any],
        similarity_threshold: float = 0.8
    ) -> Dict[str, List[str]]:
        """
        Find existing patterns that match new guideline requirements
        """

        similar_patterns = {
            "use_cases": [],
            "workflows": [],
            "quality_rubrics": [],
            "agent_capabilities": []
        }

        # Analyze new content
        new_characteristics = self._extractCharacteristics(new_guideline_content)

        # Compare with existing patterns
        for pattern_id, pattern in self.pattern_library["use_cases"].items():
            similarity = self._calculatePatternSimilarity(
                new_characteristics,
                pattern
            )

            if similarity >= similarity_threshold:
                similar_patterns["use_cases"].append({
                    "pattern_id": pattern_id,
                    "similarity": similarity,
                    "reuse_potential": self._assessReusePotential(pattern, new_characteristics)
                })

        return similar_patterns

    def customizePatternForClient(
        self,
        pattern_id: str,
        pattern_type: str,
        client_customizations: Dict[str, Any],
        client_id: str
    ) -> Dict[str, Any]:
        """
        Customize generic pattern for specific client requirements
        """

        base_pattern = self.pattern_library[pattern_type].get(pattern_id)
        if not base_pattern:
            raise ValueError(f"Pattern {pattern_id} not found in {pattern_type}")

        # Apply client-specific customizations
        customized_pattern = self._applyCustomizations(
            base_pattern,
            client_customizations,
            client_id
        )

        return customized_pattern

    # ========================================================================
    # UTILITY METHODS (Simplified implementations)
    # ========================================================================

    def _parseGuidelineDocument(self, path: str) -> Dict[str, Any]:
        """Parse guideline document - placeholder implementation"""
        # This would integrate with your existing guideline analysis pipeline
        return {
            "workflow_stages": ["analyze_context", "generate_response", "validate_quality"],
            "quality_requirements": [
                {
                    "name": "response_appropriateness",
                    "dimensions": [
                        {"name": "tone_match", "weight": 0.25},
                        {"name": "formality_level", "weight": 0.2}
                    ]
                }
            ],
            "constraints": {"word_count": {"min": 150, "max": 500}},
            "domain": "communication"
        }

    def _determinePatternName(self, content: Dict) -> str:
        """Determine generic pattern name from content"""
        # Analyze content to determine pattern
        if "email" in str(content).lower():
            return "professional_email_response"
        elif "document" in str(content).lower():
            return "document_creation"
        else:
            return "text_composition"

    def _extractDomain(self, content: Dict) -> str:
        """Extract business domain"""
        return content.get("domain", "communication")

    def _initializeKnownPatterns(self) -> Dict:
        """Initialize library of known patterns"""
        return {
            "communication": ["email_response", "chat_support", "formal_correspondence"],
            "content_creation": ["article_writing", "social_media", "documentation"],
            "data_processing": ["classification", "extraction", "validation"]
        }

    # Additional utility methods would be implemented here...
    def _identifyInputTypes(self, content: Dict) -> List[str]:
        return ["text_input", "context_metadata"]

    def _identifyOutputTypes(self, content: Dict) -> List[str]:
        return ["annotated_text", "quality_scores"]

    def _extractConstraints(self, content: Dict) -> Dict[str, Any]:
        return content.get("constraints", {})

    def _mapQualityDimensions(self, content: Dict) -> List[str]:
        return ["appropriateness", "completeness", "professionalism"]

    def _identifyWorkflowStages(self, content: Dict) -> List[str]:
        return content.get("workflow_stages", [])

    def _assessComplexity(self, content: Dict) -> str:
        return "medium"  # Simplified

    def _estimateBaselineTime(self, content: Dict, complexity: str) -> int:
        complexity_time = {"simple": 5, "medium": 15, "complex": 30}
        return complexity_time.get(complexity, 15)

# ============================================================================
# EXAMPLE USAGE
# ============================================================================

def demonstratePatternExtraction():
    """
    Example of extracting client-agnostic patterns
    """

    extractor = ClientAgnosticPatternExtractor()

    # Extract patterns from client guideline
    pattern_ids = extractor.extractPatternsFromClientGuideline(
        guideline_path="client_a_email_guidelines.pdf",
        client_id="client_a",
        guideline_metadata={"guideline_name": "email_response_v2"}
    )

    print("Extracted Patterns:")
    for pattern_type, ids in pattern_ids.items():
        print(f"  {pattern_type}: {ids}")

    # Find similar patterns for new client
    similar = extractor.findSimilarPatterns(
        new_guideline_content={"domain": "communication", "type": "email"},
        similarity_threshold=0.7
    )

    print(f"\nSimilar patterns found: {len(similar['use_cases'])}")

    # Customize pattern for new client
    if pattern_ids["use_cases"]:
        customized = extractor.customizePatternForClient(
            pattern_id=pattern_ids["use_cases"][0],
            pattern_type="use_cases",
            client_customizations={"tone": "formal", "industry": "healthcare"},
            client_id="client_b"
        )
        print(f"\nCustomized pattern for client_b")

if __name__ == "__main__":
    demonstratePatternExtraction()