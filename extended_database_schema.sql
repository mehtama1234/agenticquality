-- WORKFLOW_SPECIFICATIONS_EXTENDED

        CREATE TABLE workflow_specifications_extended (
            workflow_spec_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            step_number INTEGER,
            step_name TEXT,
            step_type TEXT,
            processing_mode TEXT, -- 'parallel', 'sequential', 'conditional'
            dependency_steps TEXT, -- JSON array of dependent step IDs
            handoff_type TEXT, -- 'ai_to_human', 'human_to_ai', 'ai_to_ai'
            escalation_triggers TEXT, -- JSON conditions for escalation
            quality_gates TEXT, -- JSON quality check definitions
            error_handling TEXT, -- How to handle failures at this step
            performance_targets TEXT, -- JSON performance requirements
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        

-- QUALITY_ASSUMPTIONS

        CREATE TABLE quality_assumptions (
            assumption_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            assumption_category TEXT, -- 'baseline', 'threshold', 'agreement', 'degradation', 'constraint'
            assumption_text TEXT NOT NULL,
            rationale TEXT,
            impact_if_violated TEXT,
            mitigation_strategy TEXT,
            validation_method TEXT,
            confidence_level REAL, -- 0.0 to 1.0
            derived_from_requirements TEXT, -- Comma-separated requirement IDs
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        

-- EDGE_CASES

        CREATE TABLE edge_cases (
            edge_case_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            edge_case_category TEXT, -- 'data_quality', 'domain_specific', 'volume_scale', 'cross_cultural', 'technology_failure'
            edge_case_description TEXT NOT NULL,
            probability TEXT, -- 'low', 'medium', 'high'
            impact_severity TEXT, -- 'low', 'medium', 'high', 'critical'
            detection_method TEXT,
            handling_procedure TEXT,
            fallback_strategy TEXT,
            prevention_measures TEXT,
            test_scenarios TEXT, -- JSON test cases
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        

-- TRAINING_REQUIREMENTS

        CREATE TABLE training_requirements (
            training_req_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            training_category TEXT, -- 'human_annotator', 'ai_model', 'quality_reviewer', 'domain_expert', 'continuous_learning'
            role_or_model TEXT, -- Who/what needs training
            training_description TEXT NOT NULL,
            prerequisites TEXT,
            training_duration TEXT,
            certification_required BOOLEAN DEFAULT FALSE,
            training_materials_needed TEXT,
            competency_assessment TEXT,
            refresh_frequency TEXT,
            cost_estimate TEXT,
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        

-- BUSINESS_CONTEXT

        CREATE TABLE business_context (
            context_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            context_category TEXT, -- 'impact', 'trade_offs', 'compliance', 'stakeholders', 'performance'
            context_description TEXT NOT NULL,
            business_value TEXT,
            success_metrics TEXT, -- JSON metrics definitions
            stakeholder_requirements TEXT, -- JSON stakeholder needs
            regulatory_requirements TEXT,
            cost_implications TEXT,
            risk_factors TEXT, -- JSON risk assessments
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        

-- TECHNICAL_SPECIFICATIONS

        CREATE TABLE technical_specifications (
            tech_spec_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            specification_category TEXT, -- 'data_format', 'integration', 'security', 'scalability', 'monitoring'
            specification_description TEXT NOT NULL,
            technical_requirements TEXT, -- JSON technical details
            implementation_constraints TEXT,
            security_requirements TEXT,
            performance_requirements TEXT,
            integration_points TEXT, -- JSON integration specifications
            monitoring_requirements TEXT, -- JSON monitoring specifications
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        

