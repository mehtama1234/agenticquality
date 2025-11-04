# The 8 Core Agent Patterns: Deep Explanation

## Pattern 1: 🔍 Detection & Identification Pattern

### What It Does
Finds specific things within data - like finding Waldo in a crowd. These agents answer: "Is X present in this data?"

### Core Logic (Same Across All Domains)
```python
class DetectorAgent:
    def detect(self, input_data, what_to_find):
        # 1. Pre-process input
        processed = self.preprocess(input_data)
        
        # 2. Apply detection algorithm
        detection_results = self.detection_model.find(processed, what_to_find)
        
        # 3. Filter by confidence
        confirmed_detections = [d for d in detection_results if d.confidence > threshold]
        
        # 4. Return structured results
        return {
            "found": len(confirmed_detections) > 0,
            "items": confirmed_detections,
            "confidence": max(d.confidence for d in confirmed_detections)
        }
```

### Real Examples Across Domains

**Medical - Pneumonia Detection**
- Input: Chest X-ray image
- Finds: Opacity patterns indicating pneumonia
- Output: "Pneumonia detected in upper right lung, 94% confidence"

**Financial - Invoice Field Detection**
- Input: Scanned invoice PDF
- Finds: Total amount, tax, vendor name fields
- Output: "Found total: $1,234.56 at coordinates (x:450, y:300)"

**Manufacturing - Defect Detection**
- Input: Product photo
- Finds: Scratches, dents, color inconsistencies
- Output: "Scratch detected, 3cm length, position: top-left"

**Social Media - Harmful Content Detection**
- Input: Post text + images
- Finds: Violence, hate speech, adult content
- Output: "Violent content detected in image, 87% confidence"

### Why It's One Pattern
All these agents:
1. Take some input data
2. Look for specific patterns/items
3. Return what they found with confidence scores
4. Use similar preprocessing → detection → filtering flow

---

## Pattern 2: 📊 Measurement & Scoring Pattern

### What It Does
Calculates "how much" or "how good" something is. These agents answer: "What's the quality score of X?"

### Core Logic (Same Across All Domains)
```python
class ScoringAgent:
    def calculate_score(self, input_data, scoring_criteria):
        # 1. Extract measurable features
        features = self.extract_features(input_data)
        
        # 2. Apply scoring algorithm
        raw_score = self.scoring_function(features, scoring_criteria)
        
        # 3. Normalize to standard range
        normalized_score = self.normalize(raw_score, min=0, max=100)
        
        # 4. Add context and breakdown
        return {
            "overall_score": normalized_score,
            "breakdown": self.score_breakdown(features),
            "threshold_status": self.check_thresholds(normalized_score),
            "confidence": self.scoring_confidence
        }
```

### Real Examples Across Domains

**Financial - OCR Accuracy Scoring**
- Input: Extracted text vs. ground truth
- Calculates: Character-level accuracy
- Output: "94.5% accuracy (945 of 1000 chars correct)"

**Speech - Transcription Quality (WER)**
- Input: Transcribed text vs. reference
- Calculates: Word Error Rate
- Output: "WER: 8.3% (17 errors in 205 words)"

**Translation - BLEU Score**
- Input: Machine translation vs. human reference
- Calculates: N-gram overlap score
- Output: "BLEU: 0.73 (Good quality translation)"

**Customer Service - Sentiment Score**
- Input: Customer message text
- Calculates: Positivity/negativity level
- Output: "Sentiment: -0.8 (Very negative)"

### Why It's One Pattern
All these agents:
1. Extract measurable features from input
2. Apply mathematical scoring function
3. Normalize results to standard scale
4. Provide detailed breakdown of score

---

## Pattern 3: ✅ Compliance & Validation Pattern

### What It Does
Checks if something follows the rules. These agents answer: "Does X meet requirements Y?"

### Core Logic (Same Across All Domains)
```python
class ValidationAgent:
    def validate(self, input_data, rules_to_check):
        # 1. Load applicable rules
        rules = self.load_rules(rules_to_check)
        
        # 2. Check each rule
        validation_results = []
        for rule in rules:
            result = self.check_rule(input_data, rule)
            validation_results.append(result)
        
        # 3. Aggregate results
        all_pass = all(r.passed for r in validation_results)
        
        # 4. Generate compliance report
        return {
            "compliant": all_pass,
            "passed_rules": [r for r in validation_results if r.passed],
            "failed_rules": [r for r in validation_results if not r.passed],
            "severity": self.calculate_severity(validation_results)
        }
```

### Real Examples Across Domains

**Legal - Contract Compliance**
- Input: Contract document
- Checks: Required clauses present, forbidden terms absent
- Output: "Non-compliant: Missing arbitration clause"

**E-commerce - Listing Validation**
- Input: Product listing
- Checks: Title length, price format, category match
- Output: "Failed: Title exceeds 200 characters"

**Financial - Tax Code Validation**
- Input: Invoice line items
- Checks: Valid tax codes, correct tax rates
- Output: "Invalid tax code 'XXX' on line 3"

**Social Media - Community Guidelines**
- Input: User post
- Checks: No hate speech, no spam, no personal info
- Output: "Violates: Personal phone number detected"

### Why It's One Pattern
All these agents:
1. Load a set of rules/requirements
2. Check input against each rule
3. Aggregate pass/fail results
4. Report compliance status with details

---

## Pattern 4: 🚦 Classification & Routing Pattern

### What It Does
Decides which bucket something belongs in and where it should go. These agents answer: "What type is X and where should it go?"

### Core Logic (Same Across All Domains)
```python
class RoutingAgent:
    def classify_and_route(self, input_data, routing_rules):
        # 1. Extract routing features
        features = self.extract_routing_features(input_data)
        
        # 2. Classify into category
        category = self.classifier.predict(features)
        confidence = self.classifier.predict_proba(features).max()
        
        # 3. Determine destination
        destination = self.routing_table[category]
        priority = self.calculate_priority(features, category)
        
        # 4. Return routing decision
        return {
            "category": category,
            "destination": destination,
            "priority": priority,
            "confidence": confidence,
            "reason": self.explain_routing(features, category)
        }
```

### Real Examples Across Domains

**Customer Service - Ticket Routing**
- Input: Support ticket
- Classifies: Billing / Technical / General
- Routes to: Billing team / Tech support / General queue
- Output: "Category: Technical, Route: Tier-2 Support, Priority: High"

**Medical - Case Severity Routing**
- Input: Patient symptoms
- Classifies: Emergency / Urgent / Routine
- Routes to: ER / Urgent care / Schedule appointment
- Output: "Severity: Urgent, Route: Next-available physician"

**Content - Moderation Queue Routing**
- Input: Flagged content
- Classifies: Spam / Harmful / False-positive
- Routes to: Auto-remove / Human review / Approve
- Output: "Type: Potential harmful, Route: Senior moderator"

**Email - Smart Inbox Routing**
- Input: Incoming email
- Classifies: Important / Promotional / Social
- Routes to: Primary / Promotions / Social inbox
- Output: "Category: Promotional, Route: Promotions folder"

### Why It's One Pattern
All these agents:
1. Analyze input to extract routing signals
2. Classify into predefined categories
3. Use routing table to find destination
4. Include priority and confidence

---

## Pattern 5: 📝 Extraction & Parsing Pattern

### What It Does
Pulls structured information out of unstructured data. These agents answer: "What specific information can I extract from X?"

### Core Logic (Same Across All Domains)
```python
class ExtractorAgent:
    def extract(self, input_data, extraction_schema):
        # 1. Identify extraction regions
        regions = self.identify_regions(input_data, extraction_schema)
        
        # 2. Extract raw data from each region
        raw_extractions = {}
        for field, region in regions.items():
            raw_extractions[field] = self.extract_from_region(input_data, region)
        
        # 3. Parse and structure
        structured_data = self.parse_extractions(raw_extractions, extraction_schema)
        
        # 4. Validate and clean
        return {
            "extracted_data": structured_data,
            "confidence": self.calculate_extraction_confidence(structured_data),
            "missing_fields": self.find_missing_required_fields(structured_data, extraction_schema),
            "quality_score": self.assess_extraction_quality(structured_data)
        }
```

### Real Examples Across Domains

**Financial - Invoice Data Extraction**
- Input: Invoice PDF
- Extracts: Vendor, amount, date, line items
- Output: `{"vendor": "ABC Corp", "total": 1234.56, "date": "2024-01-15"}`

**Legal - Contract Clause Extraction**
- Input: Legal document
- Extracts: Parties, terms, dates, obligations
- Output: `{"party1": "Acme Inc", "term": "2 years", "start_date": "2024-01-01"}`

**Medical - Patient Info Extraction**
- Input: Medical form
- Extracts: Name, DOB, conditions, medications
- Output: `{"patient": "John Doe", "dob": "1980-01-15", "conditions": ["diabetes"]}`

**Academic - Citation Extraction**
- Input: Research paper
- Extracts: Title, authors, journal, year
- Output: `{"title": "AI in Healthcare", "authors": ["Smith, J."], "year": 2024}`

### Why It's One Pattern
All these agents:
1. Locate regions containing desired info
2. Extract raw data from regions
3. Parse into structured format
4. Validate completeness and quality

---

## Pattern 6: 🔄 Comparison & Matching Pattern

### What It Does
Compares items against references or each other. These agents answer: "How similar is X to Y?"

### Core Logic (Same Across All Domains)
```python
class ComparatorAgent:
    def compare(self, item_a, item_b, comparison_criteria):
        # 1. Normalize inputs for comparison
        norm_a = self.normalize(item_a)
        norm_b = self.normalize(item_b)
        
        # 2. Extract comparison features
        features_a = self.extract_features(norm_a, comparison_criteria)
        features_b = self.extract_features(norm_b, comparison_criteria)
        
        # 3. Calculate similarity scores
        similarity_scores = {}
        for criterion in comparison_criteria:
            similarity_scores[criterion] = self.calculate_similarity(
                features_a[criterion], 
                features_b[criterion]
            )
        
        # 4. Aggregate and return
        return {
            "overall_match": self.aggregate_scores(similarity_scores),
            "detailed_scores": similarity_scores,
            "differences": self.identify_differences(features_a, features_b),
            "match_confidence": self.calculate_confidence(similarity_scores)
        }
```

### Real Examples Across Domains

**E-commerce - Product Duplicate Detection**
- Compares: Two product listings
- Checks: Title, image, price, description similarity
- Output: "87% match - likely duplicate listing"

**Manufacturing - Spec Compliance**
- Compares: Produced item vs. specification
- Checks: Dimensions, color, weight
- Output: "Width: ✓ (10.1cm vs 10cm ±0.2), Color: ✗ (RGB diff > threshold)"

**Translation - Reference Matching**
- Compares: Machine translation vs. human reference
- Checks: Semantic similarity, key term preservation
- Output: "82% semantic match, all key terms preserved"

**Media - Image Similarity**
- Compares: Uploaded image vs. copyright database
- Checks: Visual features, color histogram
- Output: "94% visual similarity - potential copyright match"

### Why It's One Pattern
All these agents:
1. Normalize two items for fair comparison
2. Extract comparable features
3. Calculate similarity metrics
4. Aggregate into overall match score

---

## Pattern 7: 🛡️ Safety & Risk Assessment Pattern

### What It Does
Evaluates potential dangers or problems. These agents answer: "What risks does X pose?"

### Core Logic (Same Across All Domains)
```python
class RiskAssessmentAgent:
    def assess_risk(self, input_data, risk_factors):
        # 1. Identify risk indicators
        risk_indicators = []
        for factor in risk_factors:
            indicators = self.detect_risk_indicators(input_data, factor)
            risk_indicators.extend(indicators)
        
        # 2. Score each risk
        risk_scores = {}
        for indicator in risk_indicators:
            risk_scores[indicator.type] = self.calculate_risk_score(indicator)
        
        # 3. Determine overall risk level
        overall_risk = self.aggregate_risk_scores(risk_scores)
        
        # 4. Generate risk report
        return {
            "risk_level": overall_risk,
            "risk_factors": risk_scores,
            "highest_risks": self.get_top_risks(risk_scores, n=3),
            "mitigation_needed": overall_risk > self.risk_threshold,
            "recommendations": self.generate_recommendations(risk_scores)
        }
```

### Real Examples Across Domains

**Financial - Fraud Risk Assessment**
- Input: Transaction data
- Assesses: Unusual patterns, velocity, amounts
- Output: "High risk: Multiple high-value transactions in 1 hour"

**Social Media - Content Safety**
- Input: User post
- Assesses: Violence, self-harm, misinformation
- Output: "Medium risk: Potentially misleading health claims"

**Legal - Contract Risk Analysis**
- Input: Contract terms
- Assesses: Liability exposure, unclear terms
- Output: "High risk: Unlimited liability clause in section 7"

**Medical - Treatment Risk Evaluation**
- Input: Patient data + proposed treatment
- Assesses: Drug interactions, contraindications
- Output: "Critical risk: Drug interaction with current medication"

### Why It's One Pattern
All these agents:
1. Scan for risk indicators
2. Score severity of each risk
3. Aggregate into overall risk level
4. Provide specific risk details and recommendations

---

## Pattern 8: 🌍 Cultural & Contextual Pattern

### What It Does
Adapts decisions based on context like location, culture, or situation. These agents answer: "How should X be interpreted in context Y?"

### Core Logic (Same Across All Domains)
```python
class ContextAgent:
    def apply_context(self, input_data, context_info):
        # 1. Identify relevant context
        active_contexts = self.identify_contexts(context_info)
        
        # 2. Load context-specific rules
        context_rules = {}
        for context in active_contexts:
            context_rules[context] = self.load_context_rules(context)
        
        # 3. Apply contextual interpretation
        interpretations = {}
        for context, rules in context_rules.items():
            interpretations[context] = self.interpret_with_rules(input_data, rules)
        
        # 4. Resolve conflicts and return
        return {
            "primary_interpretation": self.resolve_conflicts(interpretations),
            "context_specific": interpretations,
            "cultural_flags": self.identify_cultural_sensitivities(interpretations),
            "adaptation_needed": self.requires_adaptation(interpretations),
            "recommendations": self.generate_contextual_recommendations(interpretations)
        }
```

### Real Examples Across Domains

**Social Media - Regional Content Moderation**
- Input: User post about politics
- Context: Posted in India vs. USA vs. Germany
- Output: "Acceptable in USA, sensitive in India, review needed for Germany"

**Translation - Cultural Adaptation**
- Input: Marketing slogan
- Context: Target market (Japan vs. Brazil)
- Output: "Direct translation inappropriate - suggests culturally adapted version"

**Customer Service - Tone Adjustment**
- Input: Response template
- Context: Customer location and cultural norms
- Output: "Use more formal tone for Japanese market"

**E-commerce - Regional Compliance**
- Input: Product listing
- Context: Selling in EU vs. US vs. China
- Output: "Requires GDPR notice for EU, FDA disclaimer for US"

### Why It's One Pattern
All these agents:
1. Identify applicable contexts
2. Load context-specific rules
3. Apply rules to interpret input
4. Provide context-aware recommendations

---

## 🔗 How The Patterns Work Together

### Example: Processing a Financial Invoice

1. **Detection Agent**: Finds invoice fields in PDF
   → "Found: Vendor name at (100,50), Total at (400,300)"

2. **Extraction Agent**: Pulls out the text
   → "Vendor: ABC Corp, Total: $1,234.56, Date: Jan 15, 2024"

3. **Scoring Agent**: Calculates OCR accuracy
   → "95.3% accuracy (1024 of 1075 characters correct)"

4. **Validation Agent**: Checks business rules
   → "Valid: Tax rate correct, vendor approved, amount within limits"

5. **Risk Assessment Agent**: Evaluates fraud risk
   → "Low risk: Vendor known, amount typical, timing normal"

6. **Comparison Agent**: Matches against previous invoices
   → "No duplicates found, pattern matches historical invoices"

7. **Classification Agent**: Determines processing path
   → "Category: Routine, Route: Auto-approval queue"

8. **Context Agent**: Applies regional rules
   → "US invoice: Apply state tax validation for California"

### The Power of Patterns

Instead of building 107 unique agents, we build:
- **8 pattern implementations** (the core logic)
- **Domain configurations** (what to detect, what rules to apply, etc.)
- **Shared infrastructure** (confidence scoring, evidence collection, routing)

This gives us:
- **Consistency**: All detection works the same way
- **Reusability**: One scoring engine, many uses
- **Maintainability**: Fix bug once, helps all domains
- **Flexibility**: Easy to add new domains
- **Quality**: Well-tested patterns vs. custom code