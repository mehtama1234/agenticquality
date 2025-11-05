import React, { useState } from 'react';
import { 
  Code, 
  TestTube, 
  Settings, 
  Eye, 
  Save, 
  Play, 
  Pause, 
  RotateCcw,
  Download,
  Upload,
  Cpu,
  Database,
  Zap as BoltIcon,
  Brain,
  Shield,
  Globe,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { AIAgentConfig } from '../types';
import { getPredictedPerformance } from '../lib/workflowHelpers';

// Define tab type explicitly to avoid casting issues
type TabType = 'config' | 'training' | 'code' | 'deploy';

interface TechnicalAIAgentCreationProps {
  agentConfig: AIAgentConfig;
  setAgentConfig: (config: AIAgentConfig) => void;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const TechnicalAIAgentCreation: React.FC<TechnicalAIAgentCreationProps> = ({
  agentConfig,
  setAgentConfig,
  activeTab,
  onTabChange
}) => {
  const [trainingStatus, setTrainingStatus] = useState<'ready' | 'training' | 'complete'>('ready');
  const [deploymentStatus, setDeploymentStatus] = useState<'draft' | 'staging' | 'production'>('draft');
  
  // Technical configuration state
  const [technicalSettings, setTechnicalSettings] = useState({
    baseModel: 'gpt-4-turbo-preview',
    temperature: 0.3,
    maxTokens: 2048,
    topP: 0.95,
    frequencyPenalty: 0.1,
    presencePenalty: 0.1,
    learningRate: 0.001,
    batchSize: 32,
    epochs: 100,
    validationSplit: 0.2,
    earlyStopping: true,
    patience: 10,
    timeout: 5000,
    batchProcessing: true,
    caching: true,
    inputSanitization: true,
    outputFiltering: true,
    auditLogging: true,
    encryption: true
  });
  
  const performance = getPredictedPerformance(agentConfig);

  // Convert simple controls to technical parameters
  const getTechnicalConfig = () => {
    return {
      model: {
        baseModel: technicalSettings.baseModel,
        temperature: (100 - agentConfig.strictness) / 100 * 0.7, // More strict = lower temperature
        maxTokens: technicalSettings.maxTokens,
        topP: technicalSettings.topP,
        frequencyPenalty: technicalSettings.frequencyPenalty,
        presencePenalty: technicalSettings.presencePenalty
      },
      training: {
        learningRate: agentConfig.speedVsAccuracy > 70 ? 0.0001 : 0.001, // Accuracy focus = lower LR
        batchSize: agentConfig.speedVsAccuracy > 50 ? 16 : 32, // Speed focus = larger batch
        epochs: agentConfig.domain === 'healthcare' ? 100 : 50,
        validationSplit: technicalSettings.validationSplit,
        earlyStopping: technicalSettings.earlyStopping,
        patience: technicalSettings.patience
      },
      inference: {
        confidenceThreshold: agentConfig.confidenceThreshold / 100,
        timeout: agentConfig.speedVsAccuracy < 50 ? 5000 : 15000, // Speed vs thorough
        batchProcessing: agentConfig.speedVsAccuracy < 50,
        caching: technicalSettings.caching
      },
      security: {
        inputSanitization: technicalSettings.inputSanitization,
        outputFiltering: agentConfig.complianceRequirements.length > 0,
        auditLogging: agentConfig.complianceRequirements.includes('HIPAA'),
        encryption: agentConfig.complianceRequirements.includes('GDPR')
      }
    };
  };

  const technicalConfig = getTechnicalConfig();

  // Define tabs with proper typing
  const tabs: Array<{ id: TabType; label: string; icon: React.ElementType }> = [
    { id: 'config', label: 'Model Config', icon: Settings },
    { id: 'training', label: 'Training', icon: Brain },
    { id: 'code', label: 'Code & Testing', icon: Code },
    { id: 'deploy', label: 'Deployment', icon: Globe }
  ];

  // Handler for tab changes with explicit typing and logging
  const handleTabChange = (tabId: TabType) => {
    console.log('TechnicalAIAgentCreation: Tab change requested:', tabId);
    console.log('TechnicalAIAgentCreation: Current activeTab:', activeTab);
    onTabChange(tabId);
  };

  const ModelConfigTab = () => (
    <div className="grid grid-cols-2 gap-8">
      {/* Core Model Settings */}
      <div className="space-y-6">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Model Configuration</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base Model</label>
              <select 
                value={technicalSettings.baseModel}
                onChange={(e) => setTechnicalSettings({...technicalSettings, baseModel: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white text-sm"
              >
                <option value="gpt-4-turbo-preview">gpt-4-turbo-preview (Recommended)</option>
                <option value="gpt-4-1106-preview">gpt-4-1106-preview</option>
                <option value="claude-3-opus">claude-3-opus</option>
                <option value="claude-3-sonnet">claude-3-sonnet</option>
                <option value="custom-fine-tuned">custom-fine-tuned</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Temperature: {technicalConfig.model.temperature.toFixed(3)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={technicalConfig.model.temperature}
                onChange={(e) => {
                  const temp = parseFloat(e.target.value);
                  const newStrictness = Math.round((1 - temp / 0.7) * 100);
                  setAgentConfig({...agentConfig, strictness: Math.max(0, Math.min(100, newStrictness))});
                }}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Deterministic</span>
                <span>Creative</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Tokens</label>
              <input
                type="number"
                value={technicalSettings.maxTokens}
                onChange={(e) => setTechnicalSettings({...technicalSettings, maxTokens: parseInt(e.target.value)})}
                min="100"
                max="4096"
                step="100"
                className="w-full p-3 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confidence Threshold: {(agentConfig.confidenceThreshold / 100).toFixed(2)}
              </label>
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.01"
                value={agentConfig.confidenceThreshold / 100}
                onChange={(e) => setAgentConfig({...agentConfig, confidenceThreshold: parseFloat(e.target.value) * 100})}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* System Prompt Configuration */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">System Prompt Engineering</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role Definition</label>
              <input
                type="text"
                value={agentConfig.role}
                onChange={(e) => setAgentConfig({...agentConfig, role: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm"
                placeholder="Senior Medical Imaging Specialist"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Domain Expertise</label>
              <select
                value={agentConfig.domain}
                onChange={(e) => setAgentConfig({...agentConfig, domain: e.target.value as any})}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm"
              >
                <option value="healthcare">Healthcare & Medical</option>
                <option value="manufacturing">Manufacturing & QC</option>
                <option value="finance">Financial Services</option>
                <option value="retail">Retail & E-commerce</option>
                <option value="general">General Purpose</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Custom Instructions</label>
              <textarea
                value={agentConfig.customInstructions}
                onChange={(e) => setAgentConfig({...agentConfig, customInstructions: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm font-mono h-32 resize-none"
                placeholder="You are an expert medical imaging specialist. Focus on..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Output Schema</label>
              <select
                value={agentConfig.outputFormat}
                onChange={(e) => setAgentConfig({...agentConfig, outputFormat: e.target.value as any})}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm"
              >
                <option value="structured-data">JSON Schema</option>
                <option value="detailed-report">Markdown Report</option>
                <option value="brief-summary">Plain Text Summary</option>
                <option value="visual-annotations">Annotated Output</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Configuration */}
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-900 mb-4">Performance Tuning</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Processing Mode</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAgentConfig({...agentConfig, speedVsAccuracy: 25})}
                  className={`p-3 text-sm border rounded-lg ${agentConfig.speedVsAccuracy < 50 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                  <BoltIcon className="h-4 w-4 mx-auto mb-1" />
                  Speed Optimized
                </button>
                <button
                  onClick={() => setAgentConfig({...agentConfig, speedVsAccuracy: 85})}
                  className={`p-3 text-sm border rounded-lg ${agentConfig.speedVsAccuracy >= 50 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                  <Brain className="h-4 w-4 mx-auto mb-1" />
                  Accuracy Focused
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timeout (ms)</label>
              <input
                type="number"
                value={technicalConfig.inference.timeout}
                onChange={(e) => setTechnicalSettings({...technicalSettings, timeout: parseInt(e.target.value)})}
                min="1000"
                max="30000"
                step="1000"
                className="w-full p-3 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Batch Processing</label>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={technicalConfig.inference.batchProcessing}
                  onChange={(e) => setTechnicalSettings({...technicalSettings, batchProcessing: e.target.checked})}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">Enable batch processing for throughput</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Caching Strategy</label>
              <select 
                value="lru"
                onChange={(e) => {/* Handle caching strategy change */}}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm"
              >
                <option value="lru">LRU Cache (Recommended)</option>
                <option value="redis">Redis Distributed</option>
                <option value="memory">In-Memory Only</option>
                <option value="disabled">Disabled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security & Compliance */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-red-900 mb-4">Security & Compliance</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Compliance Standards</label>
              <div className="space-y-2">
                {['HIPAA', 'GDPR', 'SOX', 'FDA', 'ISO 27001'].map((standard) => (
                  <label key={standard} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.complianceRequirements.includes(standard)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setAgentConfig({
                            ...agentConfig,
                            complianceRequirements: [...agentConfig.complianceRequirements, standard]
                          });
                        } else {
                          setAgentConfig({
                            ...agentConfig,
                            complianceRequirements: agentConfig.complianceRequirements.filter(c => c !== standard)
                          });
                        }
                      }}
                      className="rounded border-gray-300"
                    />
                    <span className="text-sm">{standard}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Security Features</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    checked={technicalConfig.security.inputSanitization} 
                    onChange={(e) => setTechnicalSettings({...technicalSettings, inputSanitization: e.target.checked})}
                    className="rounded border-gray-300" 
                  />
                  <span className="text-sm">Input Sanitization</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    checked={technicalConfig.security.outputFiltering} 
                    onChange={(e) => setTechnicalSettings({...technicalSettings, outputFiltering: e.target.checked})}
                    className="rounded border-gray-300" 
                  />
                  <span className="text-sm">Output Content Filtering</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    checked={technicalConfig.security.auditLogging} 
                    onChange={(e) => setTechnicalSettings({...technicalSettings, auditLogging: e.target.checked})}
                    className="rounded border-gray-300" 
                  />
                  <span className="text-sm">Audit Logging</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    checked={technicalConfig.security.encryption} 
                    onChange={(e) => setTechnicalSettings({...technicalSettings, encryption: e.target.checked})}
                    className="rounded border-gray-300" 
                  />
                  <span className="text-sm">End-to-End Encryption</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Human Escalation Rules</label>
              <textarea
                value={agentConfig.escalationRules}
                onChange={(e) => setAgentConfig({...agentConfig, escalationRules: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm h-20 resize-none"
                placeholder="if confidence < 0.9 or contains('pediatric') then escalate..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const TrainingTab = () => (
    <div className="grid grid-cols-3 gap-8">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Training Configuration</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Learning Rate</label>
            <input
              type="number"
              value={technicalConfig.training.learningRate}
              onChange={(e) => setTechnicalSettings({...technicalSettings, learningRate: parseFloat(e.target.value)})}
              step="0.0001"
              min="0.0001"
              max="0.01"
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Batch Size</label>
            <select 
              value={technicalConfig.training.batchSize}
              onChange={(e) => setTechnicalSettings({...technicalSettings, batchSize: parseInt(e.target.value)})}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
            >
              <option value="8">8 (Memory Efficient)</option>
              <option value="16">16 (Balanced)</option>
              <option value="32">32 (Fast Training)</option>
              <option value="64">64 (High Throughput)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Epochs</label>
            <input
              type="number"
              value={technicalConfig.training.epochs}
              onChange={(e) => setTechnicalSettings({...technicalSettings, epochs: parseInt(e.target.value)})}
              min="10"
              max="200"
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Validation Split</label>
            <input
              type="range"
              min="0.1"
              max="0.3"
              step="0.05"
              value={technicalConfig.training.validationSplit}
              onChange={(e) => setTechnicalSettings({...technicalSettings, validationSplit: parseFloat(e.target.value)})}
              className="w-full"
            />
            <div className="text-xs text-gray-500 mt-1">{(technicalConfig.training.validationSplit * 100).toFixed(0)}%</div>
          </div>

          <div>
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={technicalConfig.training.earlyStopping} 
                onChange={(e) => setTechnicalSettings({...technicalSettings, earlyStopping: e.target.checked})}
                className="rounded border-gray-300" 
              />
              <span className="text-sm">Early Stopping</span>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Training Progress</h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Data Processing</span>
              <span className="text-green-600">{trainingStatus === 'ready' ? 'Complete' : 'Processing...'}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full w-full"></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Model Training</span>
              <span className="text-blue-600">
                {trainingStatus === 'training' ? '73% Complete' : 
                 trainingStatus === 'complete' ? 'Complete' : 'Ready'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className={`h-2 rounded-full ${
                trainingStatus === 'training' ? 'bg-blue-500 w-3/4 animate-pulse' :
                trainingStatus === 'complete' ? 'bg-green-500 w-full' : 'bg-gray-300 w-0'
              }`}></div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-900 mb-2">Current Metrics</div>
            <div className="text-xs text-blue-700 space-y-1">
              <div>Accuracy: {performance.accuracy}% (↑ 2.1%)</div>
              <div>Loss: 0.23 (↓ 0.05)</div>
              <div>Validation: {(performance.accuracy - 2).toFixed(1)}%</div>
              <div>Epoch: 47/{technicalConfig.training.epochs}</div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setTrainingStatus(trainingStatus === 'training' ? 'ready' : 'training')}
              className={`w-full py-2 px-4 rounded text-sm font-medium ${
                trainingStatus === 'training' 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {trainingStatus === 'training' ? (
                <>
                  <Pause className="h-4 w-4 mr-2 inline" />
                  Pause Training
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2 inline" />
                  Start Training
                </>
              )}
            </button>
            <button className="w-full border border-gray-300 hover:bg-gray-50 py-2 px-4 rounded text-sm">
              <Settings className="h-4 w-4 mr-2 inline" />
              Adjust Hyperparameters
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Dataset Management</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Training Data</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
              <div className="text-sm text-gray-600">Drop files or click to upload</div>
              <div className="text-xs text-gray-500 mt-1">JSON, CSV, JSONL supported</div>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-900 mb-2">Current Dataset</div>
            <div className="text-xs text-gray-700 space-y-1">
              <div>• 47,235 training samples</div>
              <div>• 12,847 validation samples</div>
              <div>• Domain: {agentConfig.domain}</div>
              <div>• Last updated: 3 days ago</div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Data Augmentation</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={false}
                  onChange={(e) => {/* Handle data augmentation change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Paraphrasing</span>
              </label>
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={false}
                  onChange={(e) => {/* Handle synthetic examples change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Synthetic Examples</span>
              </label>
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={false}
                  onChange={(e) => {/* Handle domain transfer change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Domain Transfer</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CodeTab = () => (
    <div className="grid grid-cols-2 gap-8">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Generated Code</h3>
        
        <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm mb-4 h-96 overflow-y-auto">
          <div className="text-green-400"># AI-Generated Agent Implementation</div>
          <div className="text-blue-300">class {agentConfig.role.replace(/\s+/g, '')}Agent:</div>
          <div className="text-white ml-4">def __init__(self):</div>
          <div className="text-white ml-8">self.model = GPT4Model(</div>
          <div className="text-white ml-12">temperature={technicalConfig.model.temperature.toFixed(3)},</div>
          <div className="text-white ml-12">max_tokens={technicalConfig.model.maxTokens},</div>
          <div className="text-white ml-12">top_p=0.95</div>
          <div className="text-white ml-8">)</div>
          <div className="text-white ml-8">self.domain = "{agentConfig.domain}"</div>
          <div className="text-white ml-8">self.threshold = {(agentConfig.confidenceThreshold / 100).toFixed(2)}</div>
          <div className="text-white ml-8">self.role = "{agentConfig.role}"</div>
          <div className="text-white ml-8">self.specializations = {JSON.stringify(agentConfig.taskSpecialization)}</div>
          <br />
          <div className="text-blue-300 ml-4">def process(self, input_data):</div>
          <div className="text-white ml-8">"""</div>
          <div className="text-white ml-8">{agentConfig.customInstructions.slice(0, 50)}...</div>
          <div className="text-white ml-8">"""</div>
          <div className="text-white ml-8">try:</div>
          <div className="text-white ml-12">result = self.model.generate(</div>
          <div className="text-white ml-16">input_data,</div>
          <div className="text-white ml-16">system_prompt=self.get_system_prompt()</div>
          <div className="text-white ml-12">)</div>
          <div className="text-white ml-12">confidence = self.calculate_confidence(result)</div>
          <div className="text-white ml-12">if confidence &lt; self.threshold:</div>
          <div className="text-white ml-16">return self.escalate_to_human(result)</div>
          <div className="text-white ml-12">return self.format_output(result)</div>
          <div className="text-white ml-8">except Exception as e:</div>
          <div className="text-white ml-12">logger.error(f"Processing failed: {JSON.stringify('{e}')}")</div>
          <div className="text-white ml-12">return self.handle_error(e)</div>
          <br />
          <div className="text-blue-300 ml-4">def get_system_prompt(self):</div>
          <div className="text-white ml-8">return f"""</div>
          <div className="text-white ml-8">You are a {agentConfig.role} specializing in {agentConfig.domain}.</div>
          <div className="text-white ml-8">Your key responsibilities: {agentConfig.taskSpecialization.join(', ')}</div>
          <div className="text-white ml-8">{agentConfig.customInstructions}</div>
          <div className="text-white ml-8">Always provide {agentConfig.outputFormat.replace('-', ' ')} format.</div>
          <div className="text-white ml-8">"""</div>
        </div>
        
        <div className="space-y-3">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded text-sm">
            <TestTube className="h-4 w-4 mr-2 inline" />
            Run Test Suite
          </button>
          <button className="w-full border border-gray-300 hover:bg-gray-50 py-2 px-4 rounded text-sm">
            <Code className="h-4 w-4 mr-2 inline" />
            Edit Code
          </button>
          <button className="w-full border border-gray-300 hover:bg-gray-50 py-2 px-4 rounded text-sm">
            <Download className="h-4 w-4 mr-2 inline" />
            Export Code
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Testing & Validation</h3>
        
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-sm font-medium text-green-900 mb-2">Test Results</div>
            <div className="text-xs text-green-700 space-y-1">
              <div>✓ Unit tests: 47/47 passed</div>
              <div>✓ Integration: All systems OK</div>
              <div>✓ Performance: <strong>{technicalConfig.inference.timeout}ms avg</strong></div>
              <div>✓ Memory: <strong>2.1GB peak</strong></div>
              <div>✓ Security: All checks passed</div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Test Dataset</label>
            <select 
              defaultValue="validation"
              onChange={(e) => {/* Handle test dataset change */}}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
            >
              <option value="validation">Validation Set (20%)</option>
              <option value="holdout">Holdout Test Set</option>
              <option value="custom">Custom Test Cases</option>
              <option value="production">Production Sample</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Test Configuration</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={true} 
                  onChange={(e) => {/* Handle performance benchmarks change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Performance Benchmarks</span>
              </label>
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={true} 
                  onChange={(e) => {/* Handle edge case testing change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Edge Case Testing</span>
              </label>
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={false} 
                  onChange={(e) => {/* Handle adversarial testing change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Adversarial Testing</span>
              </label>
              <label className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  defaultChecked={true} 
                  onChange={(e) => {/* Handle compliance validation change */}}
                  className="rounded border-gray-300" 
                />
                <span className="text-sm">Compliance Validation</span>
              </label>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-900 mb-2">Performance Metrics</div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-gray-600">Latency P95</div>
                <div className="font-medium">{Math.round(technicalConfig.inference.timeout * 0.8)}ms</div>
              </div>
              <div>
                <div className="text-gray-600">Throughput</div>
                <div className="font-medium">{technicalConfig.inference.batchProcessing ? '50' : '25'} req/s</div>
              </div>
              <div>
                <div className="text-gray-600">Accuracy</div>
                <div className="font-medium">{performance.accuracy}%</div>
              </div>
              <div>
                <div className="text-gray-600">Error Rate</div>
                <div className="font-medium">{(100 - performance.accuracy).toFixed(1)}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const DeploymentTab = () => (
    <div className="grid grid-cols-3 gap-8">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Deployment Configuration</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Environment</label>
            <div className="space-y-2">
              {(['draft', 'staging', 'production'] as const).map((env) => (
                <label key={env} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="deployment"
                    value={env}
                    checked={deploymentStatus === env}
                    onChange={(e) => setDeploymentStatus(e.target.value as any)}
                    className="border-gray-300"
                  />
                  <span className="text-sm capitalize">{env}</span>
                  {env === deploymentStatus && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Current</span>
                  )}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Scaling Configuration</label>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-600">Min Instances</label>
                <input 
                  type="number" 
                  min="1" 
                  max="10" 
                  defaultValue="2" 
                  onChange={(e) => {/* Handle min instances change */}}
                  className="w-full p-2 border border-gray-300 rounded text-sm" 
                />
              </div>
              <div>
                <label className="text-xs text-gray-600">Max Instances</label>
                <input 
                  type="number" 
                  min="1" 
                  max="100" 
                  defaultValue="10" 
                  onChange={(e) => {/* Handle max instances change */}}
                  className="w-full p-2 border border-gray-300 rounded text-sm" 
                />
              </div>
              <div>
                <label className="text-xs text-gray-600">CPU Threshold (%)</label>
                <input 
                  type="number" 
                  min="50" 
                  max="90" 
                  defaultValue="70" 
                  onChange={(e) => {/* Handle CPU threshold change */}}
                  className="w-full p-2 border border-gray-300 rounded text-sm" 
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Resource Limits</label>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>CPU:</span>
                <span>2 cores</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Memory:</span>
                <span>4GB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Storage:</span>
                <span>20GB</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">API Configuration</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">API Endpoints</label>
            <div className="space-y-2">
              {agentConfig.integrations.map((integration, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={integration}
                    onChange={(e) => {
                      const newIntegrations = [...agentConfig.integrations];
                      newIntegrations[index] = e.target.value;
                      setAgentConfig({...agentConfig, integrations: newIntegrations});
                    }}
                    className="flex-1 p-2 border border-gray-300 rounded text-sm font-mono"
                    placeholder="https://api.hospital.com/scans"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rate Limiting</label>
            <select 
              defaultValue="1000"
              onChange={(e) => {/* Handle rate limiting change */}}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
            >
              <option value="1000">1000 requests/hour</option>
              <option value="5000">5000 requests/hour</option>
              <option value="10000">10000 requests/hour</option>
              <option value="custom">Custom limit</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Authentication</label>
            <select 
              defaultValue="api-key"
              onChange={(e) => {/* Handle authentication change */}}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
            >
              <option value="api-key">API Key</option>
              <option value="oauth">OAuth 2.0</option>
              <option value="jwt">JWT Token</option>
              <option value="mtls">mTLS</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
            <input
              type="text"
              placeholder="https://api.hospital.com/webhooks/agent"
              onChange={(e) => {/* Handle webhook URL change */}}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm font-mono"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Monitoring & Alerts</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Health Checks</label>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Endpoint Health</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  <CheckCircle className="h-3 w-3 inline mr-1" />
                  Healthy
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Model Health</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  <CheckCircle className="h-3 w-3 inline mr-1" />
                  Healthy
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Database</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  <CheckCircle className="h-3 w-3 inline mr-1" />
                  Healthy
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alert Thresholds</label>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-600">Error Rate (%)</label>
                <input 
                  type="number" 
                  min="1" 
                  max="50" 
                  defaultValue="5" 
                  onChange={(e) => {/* Handle error rate threshold change */}}
                  className="w-full p-2 border border-gray-300 rounded text-sm" 
                />
              </div>
              <div>
                <label className="text-xs text-gray-600">Response Time (ms)</label>
                <input 
                  type="number" 
                  min="1000" 
                  max="10000" 
                  defaultValue="3000" 
                  onChange={(e) => {/* Handle response time threshold change */}}
                  className="w-full p-2 border border-gray-300 rounded text-sm" 
                />
              </div>
              <div>
                <label className="text-xs text-gray-600">Queue Depth</label>
                <input 
                  type="number" 
                  min="10" 
                  max="1000" 
                  defaultValue="100" 
                  onChange={(e) => {/* Handle queue depth threshold change */}}
                  className="w-full p-2 border border-gray-300 rounded text-sm" 
                />
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-900 mb-2">Deployment Status</div>
            <div className="text-xs text-purple-700">
              {deploymentStatus === 'production' ? 'Live in production' :
               deploymentStatus === 'staging' ? 'Deployed to staging' :
               'Draft - ready for deployment'}
            </div>
          </div>

          <div className="space-y-2">
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded text-sm">
              <BoltIcon className="h-4 w-4 mr-2 inline" />
              Deploy to {deploymentStatus === 'draft' ? 'Staging' : 'Production'}
            </button>
            <button className="w-full border border-gray-300 hover:bg-gray-50 py-2 px-4 rounded text-sm">
              <Eye className="h-4 w-4 mr-2 inline" />
              Preview Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Tab Navigation */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4 mr-2 inline" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="flex justify-between items-center mt-6">
          <div className="flex space-x-3">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Agent:</span> {agentConfig.role}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Domain:</span> {agentConfig.domain}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Accuracy:</span> {performance.accuracy}%
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Active Tab:</span> <strong>{activeTab}</strong>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </button>
            <button className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
              <Save className="h-4 w-4 mr-2" />
              Save Configuration
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'config' && <ModelConfigTab />}
        {activeTab === 'training' && <TrainingTab />}
        {activeTab === 'code' && <CodeTab />}
        {activeTab === 'deploy' && <DeploymentTab />}
      </div>
    </div>
  );
};