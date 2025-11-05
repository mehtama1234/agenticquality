import React from 'react';
import { 
  UserCheck, 
  Languages, 
  Target as TargetIcon, 
  MessageSquare, 
  Palette, 
  Shield as ShieldIcon, 
  Zap as Lightning, 
  HandHeart, 
  Link, 
  AlertOctagon, 
  Users, 
  CheckCircle, 
  Save, 
  RotateCcw, 
  Plus, 
  X 
} from 'lucide-react';
import { AIAgentConfig } from '../types';
import { getPredictedPerformance, getDomainIcon } from '../lib/workflowHelpers';

interface SimpleAIAgentCreationProps {
  agentConfig: AIAgentConfig;
  setAgentConfig: (config: AIAgentConfig) => void;
}

export const SimpleAIAgentCreation: React.FC<SimpleAIAgentCreationProps> = ({
  agentConfig,
  setAgentConfig
}) => {
  const performance = getPredictedPerformance(agentConfig);
  const DomainIcon = getDomainIcon(agentConfig.domain);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-medium text-gray-900 mb-3">Create Your AI Helper</h2>
          <p className="text-lg text-gray-600">Tell us what you need, and we'll build the perfect AI assistant for your team</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Configuration */}
          <div className="space-y-8">
            {/* Identity Section */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-medium text-blue-900 mb-5 flex items-center">
                <UserCheck className="h-5 w-5 mr-2" />
                Who Should This AI Helper Be?
              </h3>
              
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">AI Helper Role</label>
                  <input
                    type="text"
                    value={agentConfig.role}
                    onChange={(e) => setAgentConfig({...agentConfig, role: e.target.value})}
                    placeholder="e.g., Senior Radiologist, Quality Inspector, Fraud Analyst"
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-base"
                  />
                  <p className="text-xs text-gray-500 mt-1">What expertise should it have?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Industry Focus</label>
                  <select
                    value={agentConfig.domain}
                    onChange={(e) => setAgentConfig({...agentConfig, domain: e.target.value as any})}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-base"
                  >
                    <option value="healthcare">Healthcare & Medical</option>
                    <option value="manufacturing">Manufacturing & Quality Control</option>
                    <option value="finance">Finance & Banking</option>
                    <option value="retail">Retail & E-commerce</option>
                    <option value="education">Education & Training</option>
                    <option value="legal">Legal & Compliance</option>
                    <option value="general">General Purpose</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">What field does it work in?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                  <select
                    value={agentConfig.language}
                    onChange={(e) => setAgentConfig({...agentConfig, language: e.target.value as any})}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-base"
                  >
                    <option value="english">English</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                    <option value="german">German</option>
                    <option value="chinese">Chinese</option>
                    <option value="japanese">Japanese</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">What language should it use?</p>
                </div>
              </div>
            </div>

            {/* Tasks & Behavior Section */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-lg font-medium text-green-900 mb-5 flex items-center">
                <TargetIcon className="h-5 w-5 mr-2" />
                What Should It Do?
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Main Skills</label>
                  <div className="space-y-2">
                    {agentConfig.taskSpecialization.map((task, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={task}
                          onChange={(e) => {
                            const newTasks = [...agentConfig.taskSpecialization];
                            newTasks[index] = e.target.value;
                            setAgentConfig({...agentConfig, taskSpecialization: newTasks});
                          }}
                          className="flex-1 p-3 border border-gray-300 rounded-lg bg-white text-base"
                          placeholder="e.g., Pattern Recognition"
                        />
                        {agentConfig.taskSpecialization.length > 1 && (
                          <button
                            onClick={() => {
                              const newTasks = agentConfig.taskSpecialization.filter((_, i) => i !== index);
                              setAgentConfig({...agentConfig, taskSpecialization: newTasks});
                            }}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    {agentConfig.taskSpecialization.length < 5 && (
                      <button
                        onClick={() => {
                          setAgentConfig({
                            ...agentConfig, 
                            taskSpecialization: [...agentConfig.taskSpecialization, '']
                          });
                        }}
                        className="w-full p-3 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-green-500 hover:text-green-600 text-base bg-white"
                      >
                        <Plus className="h-4 w-4 mr-2 inline" />
                        Add Another Skill
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">What specific tasks should it excel at?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
                  <textarea
                    value={agentConfig.customInstructions}
                    onChange={(e) => setAgentConfig({...agentConfig, customInstructions: e.target.value})}
                    placeholder="e.g., Be extra careful with pediatric cases, always explain reasoning, prioritize urgent cases..."
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white h-24 resize-none text-base"
                  />
                  <p className="text-xs text-gray-500 mt-1">Any specific guidance for how it should work?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">How Should Results Look?</label>
                  <select
                    value={agentConfig.outputFormat}
                    onChange={(e) => setAgentConfig({...agentConfig, outputFormat: e.target.value as any})}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-base"
                  >
                    <option value="detailed-report">Detailed Report (Full explanation)</option>
                    <option value="brief-summary">Brief Summary (Key points only)</option>
                    <option value="structured-data">Structured Data (Tables & lists)</option>
                    <option value="visual-annotations">Visual Annotations (Highlighted images)</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">What format do you prefer?</p>
                </div>
              </div>
            </div>

            {/* Behavior Controls */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <h3 className="text-lg font-medium text-purple-900 mb-5 flex items-center">
                <ShieldIcon className="h-5 w-5 mr-2" />
                How Should It Behave?
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">How Careful Should It Be?</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={agentConfig.strictness}
                    onChange={(e) => setAgentConfig({...agentConfig, strictness: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>Relaxed</span>
                    <span className="font-medium text-purple-600">{agentConfig.strictness}% Careful</span>
                    <span>Very Strict</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Controls how cautious the AI is when making decisions</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Speed vs Accuracy</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={agentConfig.speedVsAccuracy}
                    onChange={(e) => setAgentConfig({...agentConfig, speedVsAccuracy: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>Fast & Good</span>
                    <span className="font-medium text-purple-600">
                      {agentConfig.speedVsAccuracy < 33 ? 'Speed' : agentConfig.speedVsAccuracy < 67 ? 'Balanced' : 'Accuracy'} Focus
                    </span>
                    <span>Slow & Perfect</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Faster processing vs more thorough analysis</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">When Should It Ask for Human Help?</label>
                  <input
                    type="range"
                    min="50"
                    max="95"
                    value={agentConfig.confidenceThreshold}
                    onChange={(e) => setAgentConfig({...agentConfig, confidenceThreshold: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>Independent</span>
                    <span className="font-medium text-purple-600">{agentConfig.confidenceThreshold}% Sure</span>
                    <span>Always Ask</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">How confident should it be before proceeding alone?</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Enable Human Backup</label>
                    <p className="text-xs text-gray-500">Route difficult cases to human experts</p>
                  </div>
                  <button
                    onClick={() => setAgentConfig({...agentConfig, humanHelp: !agentConfig.humanHelp})}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      agentConfig.humanHelp ? 'bg-purple-600' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      agentConfig.humanHelp ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Connections & Preview */}
          <div className="space-y-8">
            {/* Connections Section */}
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
              <h3 className="text-lg font-medium text-orange-900 mb-5 flex items-center">
                <Link className="h-5 w-5 mr-2" />
                How Should It Connect?
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">System Connections</label>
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
                          className="flex-1 p-3 border border-gray-300 rounded-lg bg-white text-base"
                          placeholder="e.g., Hospital EMR, Slack, Email"
                        />
                        {agentConfig.integrations.length > 1 && (
                          <button
                            onClick={() => {
                              const newIntegrations = agentConfig.integrations.filter((_, i) => i !== index);
                              setAgentConfig({...agentConfig, integrations: newIntegrations});
                            }}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    {agentConfig.integrations.length < 5 && (
                      <button
                        onClick={() => {
                          setAgentConfig({
                            ...agentConfig, 
                            integrations: [...agentConfig.integrations, '']
                          });
                        }}
                        className="w-full p-3 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-orange-500 hover:text-orange-600 text-base bg-white"
                      >
                        <Plus className="h-4 w-4 mr-2 inline" />
                        Add System Connection
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">What systems should it work with?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Compliance Requirements</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['HIPAA', 'GDPR', 'SOX', 'FDA', 'ISO 27001', 'Custom'].map((compliance) => (
                      <label key={compliance} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={agentConfig.complianceRequirements.includes(compliance)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setAgentConfig({
                                ...agentConfig,
                                complianceRequirements: [...agentConfig.complianceRequirements, compliance]
                              });
                            } else {
                              setAgentConfig({
                                ...agentConfig,
                                complianceRequirements: agentConfig.complianceRequirements.filter(c => c !== compliance)
                              });
                            }
                          }}
                          className="rounded border-gray-300"
                        />
                        <span>{compliance}</span>
                      </label>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Any regulations it must follow?</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">When to Get Human Help</label>
                  <textarea
                    value={agentConfig.escalationRules}
                    onChange={(e) => setAgentConfig({...agentConfig, escalationRules: e.target.value})}
                    placeholder="e.g., Always escalate pediatric emergencies, flag unusual patterns, get approval for high-value decisions..."
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white h-20 resize-none text-base"
                  />
                  <p className="text-xs text-gray-500 mt-1">Special cases that need human attention</p>
                </div>
              </div>
            </div>

            {/* Preview Section */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-medium text-blue-900 mb-4">Your AI Helper Will:</h3>
              <div className="space-y-3 text-base">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span>Act as a <strong>{agentConfig.role}</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span>Work with <strong>{performance.accuracy}%</strong> accuracy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span>Process cases at <strong>{performance.speed.toLowerCase()}</strong> speed</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span>Send <strong>~{Math.round(performance.humanReviews)}%</strong> of cases to humans</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span>Specialize in <strong>{agentConfig.domain}</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span>Deliver results as <strong>{agentConfig.outputFormat.replace('-', ' ')}</strong></span>
                </div>
              </div>
            </div>

            {/* Impact Section */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-lg font-medium text-green-900 mb-4">Expected Impact:</h3>
              <div className="space-y-3 text-base text-green-800">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></div>
                  <span>Reduce review time by <strong>40-60%</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></div>
                  <span>Catch <strong>95%</strong> of important cases</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></div>
                  <span>Free up <strong>3-4 hours</strong> daily for your team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></div>
                  <span>Improve consistency across all reviews</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></div>
                  <span>Meet <strong>{agentConfig.complianceRequirements.length}</strong> compliance requirements</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-xl text-lg">
                <Save className="h-5 w-5 mr-2 inline" />
                Create This AI Helper
              </button>
              <button 
                onClick={() => setAgentConfig({
                  strictness: 75,
                  speedVsAccuracy: 80,
                  confidenceThreshold: 85,
                  humanHelp: true,
                  role: 'Medical Imaging Specialist',
                  domain: 'healthcare',
                  taskSpecialization: ['Pattern Recognition', 'Anomaly Detection', 'Urgent Case Triage'],
                  customInstructions: 'Focus on identifying critical conditions that require immediate attention. Be extra careful with pediatric cases.',
                  outputFormat: 'detailed-report',
                  integrations: ['Hospital EMR', 'PACS System', 'Alert Dashboard'],
                  language: 'english',
                  complianceRequirements: ['HIPAA', 'FDA Medical Device'],
                  escalationRules: 'Always escalate cases with confidence below 90% or any pediatric emergencies',
                  specialization: 'general',
                  riskTolerance: 'balanced'
                })}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-4 px-6 rounded-xl text-lg"
              >
                <RotateCcw className="h-5 w-5 mr-2 inline" />
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};