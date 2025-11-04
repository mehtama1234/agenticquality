# Visual Guide: How the 8 Core Agent Patterns Connect

## 🎯 The Universal Quality Pipeline

```mermaid
graph TB
    subgraph "Input Layer"
        A[Raw Input Data]
    end
    
    subgraph "Pattern 1: Detection"
        B[🔍 Detection Agent]
        B --> B1[Find Elements]
        B --> B2[Identify Regions]
        B --> B3[Locate Features]
    end
    
    subgraph "Pattern 5: Extraction"
        C[📝 Extraction Agent]
        C --> C1[Pull Text]
        C --> C2[Extract Values]
        C --> C3[Parse Structure]
    end
    
    subgraph "Pattern 2: Scoring"
        D[📊 Scoring Agent]
        D --> D1[Calculate Accuracy]
        D --> D2[Compute Metrics]
        D --> D3[Generate Score]
    end
    
    subgraph "Pattern 3: Validation"
        E[✅ Validation Agent]
        E --> E1[Check Rules]
        E --> E2[Verify Compliance]
        E --> E3[Validate Format]
    end
    
    subgraph "Pattern 6: Comparison"
        F[🔄 Comparison Agent]
        F --> F1[Match Reference]
        F --> F2[Find Duplicates]
        F --> F3[Check Similarity]
    end
    
    subgraph "Pattern 7: Risk Assessment"
        G[🛡️ Risk Agent]
        G --> G1[Evaluate Safety]
        G --> G2[Assess Fraud]
        G --> G3[Check Liability]
    end
    
    subgraph "Pattern 8: Context"
        H[🌍 Context Agent]
        H --> H1[Apply Culture]
        H --> H2[Check Region]
        H --> H3[Adapt Rules]
    end
    
    subgraph "Pattern 4: Routing"
        I[🚦 Routing Agent]
        I --> I1[Classify Type]
        I --> I2[Set Priority]
        I --> I3[Choose Queue]
    end
    
    subgraph "Output Layer"
        J[Final Decision]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
```

## 📊 Pattern Usage by Domain

| Domain | Detection | Scoring | Validation | Routing | Extraction | Comparison | Risk | Context |
|--------|-----------|---------|------------|---------|------------|------------|------|---------|
| Medical | ✅ Pneumonia | ✅ Confidence | ✅ Protocol | ✅ Severity | ✅ Patient Data | ✅ Prior Scans | ✅ Treatment Risk | ❌ |
| Financial | ✅ Fields | ✅ OCR Accuracy | ✅ Tax Codes | ✅ Approval | ✅ Invoice Data | ✅ Duplicates | ✅ Fraud | ✅ Regional Tax |
| Social Media | ✅ Harmful | ✅ Sentiment | ✅ Policy | ✅ Moderation | ✅ Hashtags | ✅ Repost | ✅ Safety | ✅ 46 Markets |
| Legal | ✅ Clauses | ✅ Risk Score | ✅ Compliance | ✅ Review Level | ✅ Terms | ✅ Precedent | ✅ Liability | ✅ Jurisdiction |
| E-commerce | ✅ Products | ✅ Quality | ✅ Listing Rules | ✅ Category | ✅ Attributes | ✅ Duplicates | ✅ Seller Risk | ✅ Market Rules |

## 🔄 Real-World Flow Examples

### Medical X-Ray Processing
```
1. 🔍 DETECT: Find lung regions in X-ray
   └─> Output: 5 regions identified
   
2. 📝 EXTRACT: Pull region characteristics  
   └─> Output: Region densities, shapes
   
3. 📊 SCORE: Calculate pneumonia probability
   └─> Output: 92% probability
   
4. ✅ VALIDATE: Check image quality standards
   └─> Output: Passes all quality checks
   
5. 🔄 COMPARE: Match against previous scans
   └─> Output: Significant change from last scan
   
6. 🛡️ ASSESS: Evaluate urgency  
   └─> Output: High priority case
   
7. 🚦 ROUTE: Send to appropriate reviewer
   └─> Output: Route to senior radiologist
```

### Financial Invoice Processing
```
1. 🔍 DETECT: Find invoice elements in PDF
   └─> Vendor, amount, date fields found
   
2. 📝 EXTRACT: Pull text from detected areas
   └─> "ABC Corp", "$1,234.56", "Jan 15, 2024"
   
3. 📊 SCORE: Calculate extraction confidence  
   └─> 94.5% OCR accuracy
   
4. ✅ VALIDATE: Check business rules
   └─> Valid vendor ✓, Correct tax ✓
   
5. 🔄 COMPARE: Check for duplicates
   └─> No matching invoices found
   
6. 🛡️ ASSESS: Evaluate fraud risk
   └─> Low risk (known vendor, normal amount)
   
7. 🌍 CONTEXT: Apply regional rules
   └─> California tax rules applied
   
8. 🚦 ROUTE: Determine processing path
   └─> Auto-approve (high confidence + low risk)
```

## 🧩 Pattern Combinations

### Binary Decision Domains (Medical, Legal)
Primary patterns: **Detect → Validate → Route**
- Focus on yes/no decisions
- High stakes require validation
- Direct routing based on pass/fail

### Scoring Domains (Financial, Speech, Translation)  
Primary patterns: **Extract → Score → Compare → Route**
- Extract measurable data
- Calculate quality scores
- Compare to thresholds
- Route based on score ranges

### Multi-Gate Domains (Social Media, Content)
Primary patterns: **Detect → Assess → Context → Validate → Route**
- Multiple independent checks
- Risk assessment critical
- Cultural context essential
- All gates must pass

### Adaptive Domains (Customer Service, E-commerce)
Primary patterns: **Detect → Extract → Score → Context → Route**
- Extract customer intent
- Score priority/sentiment
- Apply regional adaptation
- Smart routing critical

## 🏗️ Building with Patterns

### Step 1: Identify Your Domain's Pattern Mix
Ask yourself:
- What needs detection? (Pattern 1)
- What needs measurement? (Pattern 2)  
- What rules must be checked? (Pattern 3)
- How should work be routed? (Pattern 4)
- What data needs extraction? (Pattern 5)
- What needs comparison? (Pattern 6)
- What risks exist? (Pattern 7)
- What contexts matter? (Pattern 8)

### Step 2: Configure Base Agents
```python
# Example: Medical X-Ray Domain Configuration

detection_config = {
    "model": "lung-region-detector-v2",
    "regions": ["upper_left", "upper_right", "middle_left", "middle_right", "lower"],
    "confidence_threshold": 0.90
}

scoring_config = {
    "metrics": ["opacity_score", "pattern_match", "region_coverage"],
    "weights": [0.4, 0.4, 0.2],
    "scale": "percentage"
}

validation_config = {
    "rules": [
        "all_regions_visible",
        "minimum_image_quality",
        "correct_orientation"
    ],
    "fail_on_any": True
}

routing_config = {
    "categories": {
        "normal": "archive",
        "abnormal_high_confidence": "attending_physician", 
        "abnormal_low_confidence": "senior_radiologist",
        "urgent": "immediate_review"
    }
}
```

### Step 3: Chain Patterns Together
```python
# Create pipeline
pipeline = QualityPipeline()
pipeline.add(DetectionAgent(detection_config))
pipeline.add(ScoringAgent(scoring_config))
pipeline.add(ValidationAgent(validation_config))
pipeline.add(RoutingAgent(routing_config))

# Process input
result = pipeline.process(xray_image)
```

## 💡 Key Insights

1. **Patterns are Lego Blocks**: Combine them differently for each domain
2. **Configuration Over Code**: Same pattern, different configs
3. **Pipeline Flexibility**: Not all domains use all patterns
4. **Shared Infrastructure**: All patterns use same evidence/audit/metrics
5. **Domain Knowledge in Config**: Expertise goes in configuration, not code