import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UrlAnalyzer } from './UrlAnalyzer';
import { HealthScore } from './HealthScore';
import { CategoryScores } from './CategoryScores';
import { CollapsibleIssueBreakdown } from '../Analysis/CollapsibleIssueBreakdown';
import { AISuggestionModal } from '../Analysis/AISuggestionModal';
import { ExportPanel } from '../Analysis/ExportPanel';
import { IssueDistributionChart } from '../Charts/IssueDistributionChart';
import { TrafficSourceChart } from '../Charts/TrafficSourceChart';
import { DevicePreview } from '../Preview/DevicePreview';
import { DetailedSuggestions } from '../Analysis/DetailedSuggestions';
import { SEOInsightReport } from '../Analysis/SEOInsightReport';
import { CircularScoreDisplay } from './CircularScoreDisplay';
import { SimulatedTrafficDashboard } from './SimulatedTrafficDashboard';
import { SEOAnalysis, SEOIssue, AISuggestion } from '../../types';
import { seoAnalysisService } from '../../services/seoAnalysisService';
import { useAuth } from '../../hooks/useAuth';

export function Dashboard() {
  const [analysis, setAnalysis] = useState<SEOAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<SEOIssue | null>(null);
  const [appliedFixes, setAppliedFixes] = useState<AISuggestion[]>([]);
  const { user } = useAuth();

  const handleAnalyze = async (url: string, forceReAnalyze: boolean = false) => {
    setLoading(true);
    setAnalysis(null);
    
    try {
      const result = await seoAnalysisService.analyzeWebsite(url, user?.uid, forceReAnalyze);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      // In a real app, you'd show an error message to the user
    } finally {
      setLoading(false);
    }
  };

  const handleIssueClick = (issue: SEOIssue) => {
    setSelectedIssue(issue);
  };

  const handleApplyFix = (suggestion: AISuggestion) => {
    setAppliedFixes(prev => [...prev, suggestion]);
    // In a real app, you'd also persist this to Firebase
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {!analysis && !loading && (
          <UrlAnalyzer onAnalyze={handleAnalyze} loading={loading} />
        )}

        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-6"></div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Analyzing Your Website</h2>
              <p className="text-gray-600">
                Performing comprehensive SEO audit with AI-powered insights...
              </p>
              <div className="mt-6 bg-gray-100 rounded-lg p-4">
                <div className="text-sm text-gray-600 space-y-2">
                  <div>🌐 Launching headless browser...</div>
                  <div>🤖 Checking robots.txt permissions...</div>
                  <div>🔍 Crawling website pages...</div>
                  <div>📊 Extracting real website data...</div>
                  <div>💡 Analyzing SEO issues...</div>
                  <div>⚡ Generating specific code fixes...</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {analysis && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900">SEO Analysis Results</h1>
              <div className="flex space-x-3">
                <button
                  onClick={() => handleAnalyze(analysis.url, true)}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  Re-Analyze
                </button>
                <button
                  onClick={() => {
                    setAnalysis(null);
                    setAppliedFixes([]);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  New Analysis
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <HealthScore score={analysis.healthScore} url={analysis.url} />
              </div>
              <div className="lg:col-span-1">
                <CategoryScores categoryScores={analysis.categoryScores} />
              </div>
              <div className="lg:col-span-1">
                <CollapsibleIssueBreakdown 
                  issues={analysis.issues} 
                  onIssueClick={handleIssueClick}
                />
              </div>
            </div>

            {/* Comprehensive Circular Score Display */}
            <CircularScoreDisplay 
              scores={{
                onPageScore: analysis.categoryScores.onPageScore || analysis.healthScore,
                performance: analysis.categoryScores.performance,
                accessibility: analysis.categoryScores.accessibility,
                seo: analysis.categoryScores.seo,
                bestPractices: analysis.categoryScores.bestPractices
              }}
              url={analysis.url}
            />

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <IssueDistributionChart issues={analysis.issues} />
              <TrafficSourceChart type="tld" />
            </div>

            {/* Simulated Traffic Analysis */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Organic Traffic Analysis</h2>
                <p className="text-gray-600 mb-6">
                  Comprehensive traffic simulation based on domain analysis and industry benchmarks. 
                  No authentication required - works instantly for any website.
                </p>
              </div>
              
              <SimulatedTrafficDashboard url={analysis.url} />
            </div>


            {/* Device Preview */}
            <DevicePreview url={analysis.url} />

            {/* SEO Insight Report */}
            {analysis.insightReport && (
              <SEOInsightReport report={analysis.insightReport} />
            )}

            {/* Detailed SEO Recommendations */}
            {analysis.detailedSuggestions && analysis.detailedSuggestions.length > 0 && (
              <DetailedSuggestions suggestions={analysis.detailedSuggestions} />
            )}

            <ExportPanel analysis={analysis} />

            {appliedFixes.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-green-900 mb-4">
                  Applied Fixes ({appliedFixes.length})
                </h3>
                <div className="space-y-3">
                  {appliedFixes.map((fix, index) => (
                    <div key={index} className="bg-white p-3 rounded-lg border border-green-200">
                      <h4 className="font-medium text-green-900">{fix.title}</h4>
                      <p className="text-sm text-green-700">{fix.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        <AnimatePresence>
          {selectedIssue && (
            <AISuggestionModal
              issue={selectedIssue}
              onClose={() => setSelectedIssue(null)}
              onApply={handleApplyFix}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}