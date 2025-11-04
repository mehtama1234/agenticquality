import pandas as pd
import json

def extract_detailed_insights():
    insights = {}
    
    # Quality Analysis File - Extract AI Agents Data
    print("EXTRACTING AI AGENTS DATA...")
    try:
        df_agents = pd.read_excel("./backend-app-clean/QualityAnalysis.xlsx", sheet_name="What Type of AI Agents")
        print(f"Found {len(df_agents)} AI agents")
        
        agents_data = []
        for _, row in df_agents.iterrows():
            agent = {
                "theme": str(row.get('Theme', '')),
                "name": str(row.get('AI AgentName', '')),
                "specialization": str(row.get('Agent Specialization', '')),
                "parent_type": str(row.get('Parent Agent Type', '')),
                "accuracy": str(row.get('Required Accuracy', ''))
            }
            agents_data.append(agent)
            
        insights['ai_agents'] = agents_data
        print("Sample agents:")
        for agent in agents_data[:3]:
            print(f"  - {agent['name']}: {agent['specialization'][:50]}...")
            
    except Exception as e:
        print(f"Error extracting agents: {e}")
    
    # Quality Analysis File - Extract Quality Criteria
    print("\nEXTRACTING QUALITY CRITERIA...")
    try:
        df_quality = pd.read_excel("./backend-app-clean/QualityAnalysis.xlsx", sheet_name="What are Quality Criteria ")
        print(f"Found {len(df_quality)} quality criteria")
        
        quality_criteria = []
        for _, row in df_quality.iterrows():
            criteria = {
                "theme": str(row.get('Quality Theme', '')),
                "description": str(row.get('Description', '')),
                "example1": str(row.get('Example 1', '')),
                "example2": str(row.get('Example 2', '')),
                "success_criteria": str(row.get('Success Criteria', ''))
            }
            quality_criteria.append(criteria)
            
        insights['quality_criteria'] = quality_criteria
        print("Sample criteria:")
        for criteria in quality_criteria[:3]:
            print(f"  - {criteria['theme']}: {criteria['description'][:50]}...")
            
    except Exception as e:
        print(f"Error extracting quality criteria: {e}")
    
    # RouterandQualityMoEAnalysisII - Extract Router Analysis
    print("\nEXTRACTING ROUTER ANALYSIS...")
    try:
        df_router = pd.read_excel("./backend-app-clean/RouterandQualityMoEAnalysisII.xlsx", sheet_name="RouterAnalysis")
        print(f"Found {len(df_router)} use cases")
        
        use_cases = []
        for _, row in df_router.iterrows():
            use_case = {
                "name": str(row.get('Use-case ', '')),
                "workflow_steps": str(row.get('Workflow Steps', '')),
                "ai_agents": str(row.get('AI Agents Needed', '')),
                "human_workers": str(row.get('Human Workers Needed', '')),
                "optimal_combo": str(row.get('Optimal Combo', ''))
            }
            use_cases.append(use_case)
            
        insights['use_cases'] = use_cases
        print("Sample use cases:")
        for uc in use_cases[:3]:
            print(f"  - {uc['name'][:40]}...")
            
    except Exception as e:
        print(f"Error extracting router analysis: {e}")
    
    # RouterandQualityMoEAnalysisII - Extract AI Agent Contracts
    print("\nEXTRACTING AI AGENT CONTRACTS...")
    try:
        df_contracts = pd.read_excel("./backend-app-clean/RouterandQualityMoEAnalysisII.xlsx", sheet_name="AI Agent Contract Specs")
        print(f"Found {len(df_contracts)} agent contracts")
        
        agent_contracts = []
        for _, row in df_contracts.iterrows():
            contract = {
                "identity": str(row.get('Agent Identity & Capabilities', '')),
                "column1": str(row.get('Unnamed: 1', '')),
                "column2": str(row.get('Unnamed: 2', '')),
                "column3": str(row.get('Unnamed: 3', ''))
            }
            agent_contracts.append(contract)
            
        insights['agent_contracts'] = agent_contracts
        
    except Exception as e:
        print(f"Error extracting agent contracts: {e}")
    
    # Knowledge Graph - Extract Entities
    print("\nEXTRACTING KNOWLEDGE GRAPH ENTITIES...")
    try:
        df_entities = pd.read_excel("./backend-app-clean/KnowledgeGraph.xlsx", sheet_name="Key Entities")
        print(f"Found {len(df_entities)} entities")
        
        entities = []
        for _, row in df_entities.iterrows():
            entity = {
                "name": str(row.get('Entity Name', '')),
                "description": str(row.get('Description', '')),
                "example": str(row.get('Example', '')),
                "key_data": str(row.get('Key Data', '')),
                "update_frequency": str(row.get('Update Frequency', ''))
            }
            entities.append(entity)
            
        insights['kg_entities'] = entities
        print("Sample entities:")
        for entity in entities[:3]:
            print(f"  - {entity['name']}: {entity['description'][:50]}...")
            
    except Exception as e:
        print(f"Error extracting KG entities: {e}")
    
    # Knowledge Graph - Extract Relationships
    print("\nEXTRACTING KNOWLEDGE GRAPH RELATIONSHIPS...")
    try:
        df_relationships = pd.read_excel("./backend-app-clean/KnowledgeGraph.xlsx", sheet_name="Key Relationship")
        print(f"Found {len(df_relationships)} relationships")
        
        relationships = []
        for _, row in df_relationships.iterrows():
            relationship = {
                "category": str(row.get('Category', '')),
                "relationship": str(row.get('Relationship', '')),
                "plain_english": str(row.get('Plain English', '')),
                "business_example": str(row.get('Business Example', ''))
            }
            relationships.append(relationship)
            
        insights['kg_relationships'] = relationships
        
    except Exception as e:
        print(f"Error extracting KG relationships: {e}")
    
    return insights

# Extract all insights
insights = extract_detailed_insights()

# Save to JSON for analysis
with open('rich_data_insights.json', 'w') as f:
    json.dump(insights, f, indent=2)

print(f"\n{'='*60}")
print("ANALYSIS OF RICH DATA FOR PIPELINE INTEGRATION")
print(f"{'='*60}")

# Analyze AI Agents patterns
if 'ai_agents' in insights:
    ai_agents = insights['ai_agents']
    themes = set(agent['theme'] for agent in ai_agents if agent['theme'] != 'nan')
    print(f"\nAI AGENT THEMES FOUND ({len(themes)}):")
    for theme in sorted(themes):
        agents_in_theme = [a for a in ai_agents if a['theme'] == theme]
        print(f"  - {theme}: {len(agents_in_theme)} agents")

# Analyze Quality Criteria patterns
if 'quality_criteria' in insights:
    quality_criteria = insights['quality_criteria']
    quality_themes = set(criteria['theme'] for criteria in quality_criteria if criteria['theme'] != 'nan')
    print(f"\nQUALITY THEMES FOUND ({len(quality_themes)}):")
    for theme in sorted(quality_themes):
        print(f"  - {theme}")

# Analyze Use Cases
if 'use_cases' in insights:
    use_cases = insights['use_cases']
    valid_cases = [uc for uc in use_cases if uc['name'] != 'nan' and len(uc['name']) > 5]
    print(f"\nUSE CASES ANALYZED ({len(valid_cases)}):")
    for uc in valid_cases[:5]:
        print(f"  - {uc['name'][:60]}...")

# Analyze Knowledge Graph Coverage
if 'kg_entities' in insights:
    entities = insights['kg_entities']
    entity_names = [e['name'] for e in entities if e['name'] != 'nan']
    print(f"\nKNOWLEDGE GRAPH ENTITIES ({len(entity_names)}):")
    print("  Sample entities:", ', '.join(entity_names[:5]))

print(f"\n{'='*60}")
print("PIPELINE INTEGRATION OPPORTUNITIES")
print(f"{'='*60}")

print("1. AI AGENT SPECIFICATIONS:")
print("   - We have detailed agent specs with themes and specializations")
print("   - Can map these to our 8 core patterns")
print("   - Accuracy requirements already defined")

print("\n2. QUALITY CRITERIA FRAMEWORK:")
print("   - Existing quality themes align with our universal rubric")
print("   - Success criteria already defined")
print("   - Examples provide concrete validation")

print("\n3. USE CASE WORKFLOWS:")
print("   - Detailed workflow steps for each domain")
print("   - AI/Human agent combinations specified")
print("   - Optimal routing strategies documented")

print("\n4. KNOWLEDGE GRAPH STRUCTURE:")
print("   - Entity relationships already mapped")
print("   - Update frequencies defined")
print("   - Business purposes documented")

print("\n5. AGENT CONTRACT SPECIFICATIONS:")
print("   - Detailed contract structures exist")
print("   - Can be used as templates for new agents")
print("   - Integration patterns established")

print(f"\nRich data insights saved to: rich_data_insights.json")