import { SEOAnalysis } from '../types';

export function generateProfessionalSEOReport(analysis: SEOAnalysis): string {
  const currentDate = new Date().toLocaleDateString();
  const websiteName = new URL(analysis.url).hostname;
  const analysisDate = new Date(analysis.timestamp).toLocaleDateString();
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Professional SEO Analysis Report - ${websiteName}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            font-size: 11pt;
            line-height: 1.5;
            color: #1f2937;
            background: white;
        }

        @page {
            size: A4;
            margin: 0.75in;
            @top-center {
                content: "Professional SEO Analysis Report";
                font-size: 10pt;
                color: #666;
            }
            @bottom-center {
                content: "Page " counter(page) " of " counter(pages);
                font-size: 10pt;
                color: #666;
            }
        }

        .page-break {
            page-break-before: always;
            break-before: page;
        }

        .no-break {
            page-break-inside: avoid;
            break-inside: avoid;
        }

        h1 {
            font-size: 28pt;
            margin-bottom: 15pt;
            border-bottom: 3pt solid #3b82f6;
            padding-bottom: 8pt;
            color: #1f2937;
            text-align: center;
        }

        h2 {
            font-size: 20pt;
            margin-top: 20pt;
            margin-bottom: 12pt;
            color: #3b82f6;
            border-left: 4pt solid #3b82f6;
            padding-left: 12pt;
        }

        h3 {
            font-size: 16pt;
            margin-top: 15pt;
            margin-bottom: 8pt;
            color: #374151;
        }

        h4 {
            font-size: 14pt;
            margin-bottom: 8pt;
            color: #1f2937;
        }

        p {
            margin-bottom: 8pt;
            text-align: justify;
        }

        ul, ol {
            margin-bottom: 12pt;
            padding-left: 20pt;
        }

        li {
            margin-bottom: 4pt;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15pt;
            page-break-inside: avoid;
            break-inside: avoid;
        }

        th, td {
            border: 1pt solid #d1d5db;
            padding: 8pt;
            text-align: left;
            font-size: 10pt;
        }

        th {
            background-color: #f3f4f6;
            font-weight: bold;
            color: #1f2937;
        }

        .score-display {
            font-size: 36pt;
            font-weight: bold;
            color: #3b82f6;
            text-align: center;
            margin: 20pt 0;
        }

        .score-circle {
            display: inline-block;
            width: 80pt;
            height: 80pt;
            border-radius: 50%;
            color: white;
            text-align: center;
            line-height: 80pt;
            font-size: 24pt;
            font-weight: bold;
            margin: 8pt;
        }

        .critical {
            border-left: 4pt solid #ef4444;
            background-color: #fef2f2;
            padding: 12pt;
            margin-bottom: 12pt;
        }

        .warning {
            border-left: 4pt solid #f59e0b;
            background-color: #fffbeb;
            padding: 12pt;
            margin-bottom: 12pt;
        }

        .info {
            border-left: 4pt solid #3b82f6;
            background-color: #eff6ff;
            padding: 12pt;
            margin-bottom: 12pt;
        }

        .executive-summary {
            background-color: #f0f9ff;
            border: 2pt solid #3b82f6;
            padding: 20pt;
            margin-bottom: 20pt;
            page-break-inside: avoid;
            break-inside: avoid;
        }

        .detailed-section {
            background-color: #f8fafc;
            border: 1pt solid #e5e7eb;
            padding: 15pt;
            margin-bottom: 15pt;
            page-break-inside: avoid;
            break-inside: avoid;
        }

        .metric-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12pt;
            margin-bottom: 15pt;
        }

        .metric-item {
            background: #f8fafc;
            border: 1pt solid #e5e7eb;
            padding: 12pt;
            border-radius: 6pt;
        }

        .metric-label {
            font-size: 10pt;
            color: #6b7280;
            margin-bottom: 4pt;
        }

        .metric-value {
            font-size: 18pt;
            font-weight: bold;
            color: #1f2937;
        }

        .recommendation-box {
            background: #f0f9ff;
            border: 1pt solid #3b82f6;
            padding: 12pt;
            margin-bottom: 12pt;
            border-radius: 6pt;
        }

        .issue-details {
            background: #fefefe;
            border: 1pt solid #e5e7eb;
            padding: 12pt;
            margin-bottom: 8pt;
            border-radius: 6pt;
        }

        code, pre {
            font-family: 'Courier New', monospace;
            background-color: #f3f4f6;
            padding: 6pt;
            border: 1pt solid #d1d5db;
            page-break-inside: avoid;
            break-inside: avoid;
            font-size: 9pt;
        }

        .cover-page {
            text-align: center;
            padding: 40pt 0;
        }

        .toc {
            background: #f8fafc;
            border: 1pt solid #e5e7eb;
            padding: 15pt;
            margin-bottom: 20pt;
        }

        .toc h3 {
            margin-bottom: 10pt;
            color: #3b82f6;
        }

        .toc ul {
            list-style: none;
            padding-left: 0;
        }

        .toc li {
            margin-bottom: 6pt;
            padding-left: 15pt;
        }

        .toc a {
            color: #1f2937;
            text-decoration: none;
        }

        .highlight-box {
            background: #fef3c7;
            border: 2pt solid #f59e0b;
            padding: 15pt;
            margin: 15pt 0;
            border-radius: 6pt;
        }

        .success-box {
            background: #d1fae5;
            border: 2pt solid #10b981;
            padding: 15pt;
            margin: 15pt 0;
            border-radius: 6pt;
        }

        .error-box {
            background: #fee2e2;
            border: 2pt solid #ef4444;
            padding: 15pt;
            margin: 15pt 0;
            border-radius: 6pt;
        }
    </style>
</head>
<body>
    <!-- COVER PAGE -->
    <div class="cover-page no-break">
        <h1>Professional SEO Analysis Report</h1>
        <h2>Comprehensive Website Performance & Optimization Analysis</h2>
        
        <div style="margin: 30pt 0;">
            <div class="score-display">${analysis.healthScore}/100</div>
            <p style="font-size: 16pt; color: #ef4444; font-weight: bold;">Overall SEO Health Score</p>
        </div>
        
        <div style="text-align: left; max-width: 500pt; margin: 0 auto;">
            <table style="width: 100%; border: none;">
                <tr>
                    <td style="border: none; padding: 8pt 0;"><strong>Target Website:</strong></td>
                    <td style="border: none; padding: 8pt 0;">${analysis.url}</td>
                </tr>
                <tr>
                    <td style="border: none; padding: 8pt 0;"><strong>Analysis Date:</strong></td>
                    <td style="border: none; padding: 8pt 0;">${analysisDate}</td>
                </tr>
                <tr>
                    <td style="border: none; padding: 8pt 0;"><strong>Report Type:</strong></td>
                    <td style="border: none; padding: 8pt 0;">Full SEO Audit & Optimization Report</td>
                </tr>
                <tr>
                    <td style="border: none; padding: 8pt 0;"><strong>Analysis Scope:</strong></td>
                    <td style="border: none; padding: 8pt 0;">Technical SEO, Content, Performance, Accessibility</td>
                </tr>
                <tr>
                    <td style="border: none; padding: 8pt 0;"><strong>Report ID:</strong></td>
                    <td style="border: none; padding: 8pt 0;">${analysis.id}</td>
                </tr>
            </table>
        </div>
        
        <div style="margin-top: 40pt;">
            <table style="width: 100%; max-width: 600pt; margin: 0 auto;">
                <thead>
                    <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Total Issues Identified</td>
                        <td>${analysis.issues.length}</td>
                        <td>${analysis.issues.length <= 5 ? 'Good' : analysis.issues.length <= 10 ? 'Needs Attention' : 'Critical'}</td>
                    </tr>
                    <tr>
                        <td>Critical Issues</td>
                        <td>${analysis.issues.filter(i => i.severity === 'critical').length}</td>
                        <td>${analysis.issues.filter(i => i.severity === 'critical').length === 0 ? 'Good' : 'Critical'}</td>
                    </tr>
                    <tr>
                        <td>High Priority Issues</td>
                        <td>${analysis.issues.filter(i => i.severity === 'warning').length}</td>
                        <td>${analysis.issues.filter(i => i.severity === 'warning').length <= 3 ? 'Good' : 'Needs Attention'}</td>
                    </tr>
                    <tr>
                        <td>AI Recommendations</td>
                        <td>${analysis.suggestions?.length || 0}</td>
                        <td>Available</td>
                    </tr>
                    <tr>
                        <td>Estimated Fix Time</td>
                        <td>${getEstimatedTotalTime(analysis.issues)}</td>
                        <td>Manageable</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- TABLE OF CONTENTS -->
    <div class="page-break"></div>
    <div class="toc no-break">
        <h3>Table of Contents</h3>
        <ul>
            <li><a href="#executive-summary">1. Executive Summary</a></li>
            <li><a href="#quick-assessment">2. Quick Assessment</a></li>
            <li><a href="#performance-analysis">3. Performance Analysis</a></li>
            <li><a href="#category-breakdown">4. Category Performance Breakdown</a></li>
            <li><a href="#detailed-analysis">5. Detailed Category Analysis</a></li>
            <li><a href="#optimization-strategy">6. Optimization Strategy</a></li>
            <li><a href="#priority-recommendations">7. Priority Optimization Recommendations</a></li>
            <li><a href="#implementation-guide">8. Implementation Guide</a></li>
            <li><a href="#technical-appendix">9. Technical Appendix</a></li>
            <li><a href="#conclusion">10. Conclusion & Next Steps</a></li>
        </ul>
    </div>

    <!-- EXECUTIVE SUMMARY -->
    <div class="page-break"></div>
    <div id="executive-summary">
        <h2>Executive Summary</h2>
        
        <div class="executive-summary">
            <h3>Website Performance Assessment: ${getPerformanceLevel(analysis.healthScore)} (${analysis.healthScore}/100)</h3>
            <p>This comprehensive SEO analysis of "${analysis.url}" was conducted using advanced automated tools and AI-powered insights, covering over 50 SEO factors across technical performance, content optimization, accessibility, and user experience. The analysis provides actionable recommendations to improve search engine rankings and overall website performance.</p>
        </div>

        <h3>KEY FINDINGS:</h3>
        <ul>
            <li><strong>Overall SEO Health Score:</strong> ${analysis.healthScore}/100 (${getPerformanceLevel(analysis.healthScore)} performance level)</li>
            <li><strong>Total Issues Identified:</strong> ${analysis.issues.length} across 9 categories</li>
            <li><strong>Critical Issues Requiring Immediate Attention:</strong> ${analysis.issues.filter(i => i.severity === 'critical').length}</li>
            <li><strong>High Priority Issues:</strong> ${analysis.issues.filter(i => i.severity === 'warning').length}</li>
            <li><strong>Combined Impact Score:</strong> ${analysis.issues.reduce((sum, issue) => sum + issue.impact, 0)} points of potential improvement</li>
            <li><strong>AI-Generated Optimization Recommendations:</strong> ${analysis.suggestions?.length || 0}</li>
        </ul>

        <h3>PERFORMANCE ANALYSIS:</h3>
        <p>${getPerformanceLevel(analysis.healthScore)} SEO performance with specific strengths and areas for improvement. ${analysis.issues.filter(i => i.severity === 'critical').length === 0 ? 'No critical issues were found, indicating solid SEO fundamentals.' : 'Critical issues require immediate attention to prevent further ranking degradation.'} ${analysis.healthScore < 50 ? 'Low performance suggests substantial optimization opportunities.' : 'Performance indicates good foundation with room for enhancement.'}</p>
    </div>

    <!-- QUICK ASSESSMENT -->
    <div class="page-break"></div>
    <div id="quick-assessment">
        <h2>Quick Assessment</h2>
        
        <div class="highlight-box">
            <h3>Quick Assessment: ${getPerformanceLevel(analysis.healthScore)} (${analysis.healthScore}/100)</h3>
            <p><strong>Total Issues Found:</strong> ${analysis.issues.length} | <strong>AI Recommendations:</strong> ${analysis.suggestions?.length || 0}</p>
            <p><strong>Critical Issues:</strong> ${analysis.issues.filter(i => i.severity === 'critical').length} | <strong>High Priority:</strong> ${analysis.issues.filter(i => i.severity === 'warning').length}</p>
            <p>This website demonstrates ${getPerformanceLevel(analysis.healthScore).toLowerCase()} SEO performance with ${analysis.issues.length > 0 ? 'significant' : 'minimal'} optimization opportunities.</p>
        </div>

        <h3>Report Overview & Key Insights</h3>
        
        <h4>IMMEDIATE ATTENTION REQUIRED:</h4>
        ${analysis.issues.filter(i => i.severity === 'critical').map((issue, index) => `
            <div class="critical">
                <strong>${index + 1}. ${issue.title} (CRITICAL)</strong> - Impact: ${issue.impact}/100
                <p>${issue.description}</p>
            </div>
        `).join('')}
        
        ${analysis.issues.filter(i => i.severity === 'critical').length === 0 ? '<p style="color: #10b981; font-weight: bold;">✓ No critical issues found - excellent foundation!</p>' : ''}

        <h4>HIGH PRIORITY ISSUES:</h4>
        ${analysis.issues.filter(i => i.severity === 'warning').map((issue, index) => `
            <div class="warning">
                <strong>${index + 1}. ${issue.title} (WARNING)</strong> - Impact: ${issue.impact}/100
                <p>${issue.description}</p>
            </div>
        `).join('')}

        <h4>OPTIMIZATION OPPORTUNITIES:</h4>
        ${analysis.issues.filter(i => i.severity === 'info').map((issue, index) => `
            <div class="info">
                <strong>${index + 1}. ${issue.title} (INFO)</strong> - Impact: ${issue.impact}/100
                <p>${issue.description}</p>
            </div>
        `).join('')}

        <h4>TOP AI RECOMMENDATIONS:</h4>
        ${analysis.suggestions?.slice(0, 3).map((suggestion, index) => `
            <div class="recommendation-box">
                <strong>${index + 1}. ${suggestion.title}</strong>
                <p>${suggestion.description}</p>
                ${suggestion.suggestedCode ? `<pre><code>${suggestion.suggestedCode}</code></pre>` : ''}
            </div>
        `).join('') || '<p>No AI recommendations available.</p>'}

        <div class="detailed-section">
            <h4>ANALYSIS METHODOLOGY</h4>
            <p>This report uses advanced SEO analysis combining automated tools with AI-powered insights to provide comprehensive optimization recommendations tailored to your website's specific needs and current performance. The analysis covers technical SEO, content optimization, performance metrics, accessibility compliance, and user experience factors.</p>
        </div>
    </div>

    <!-- PERFORMANCE ANALYSIS -->
    <div class="page-break"></div>
    <div id="performance-analysis">
        <h2>Performance Analysis</h2>
        
        <div class="metric-grid">
            <div class="metric-item">
                <div class="metric-label">Content Optimization</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.contentOptimization)};">${analysis.categoryScores.contentOptimization}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">SEO Best Practices</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.bestPractices)};">${analysis.categoryScores.bestPractices}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">Overall Performance</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.performance)};">${analysis.categoryScores.performance}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">Meta Tags & Descriptions</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.metaTags)};">${analysis.categoryScores.metaTags}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">On-Page Score</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.onPageScore || 0)};">${analysis.categoryScores.onPageScore || 0}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">General SEO Factors</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.seo)};">${analysis.categoryScores.seo}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">Technical SEO</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.technicalSEO)};">${analysis.categoryScores.technicalSEO}/100</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">Accessibility Compliance</div>
                <div class="metric-value" style="color: ${getScoreColor(analysis.categoryScores.accessibility)};">${analysis.categoryScores.accessibility}/100</div>
            </div>
        </div>
    </div>

    <!-- CATEGORY BREAKDOWN -->
    <div class="page-break"></div>
    <div id="category-breakdown">
        <h2>Category Performance Breakdown</h2>
        
        <table>
            <thead>
                <tr>
                    <th>Category</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Impact on SEO</th>
                    <th>Priority Level</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Content Optimization</td>
                    <td>${analysis.categoryScores.contentOptimization}/100</td>
                    <td>${getStatusText(analysis.categoryScores.contentOptimization)}</td>
                    <td>High</td>
                    <td>${analysis.categoryScores.contentOptimization < 70 ? 'Critical' : 'Medium'}</td>
                </tr>
                <tr>
                    <td>SEO Best Practices</td>
                    <td>${analysis.categoryScores.bestPractices}/100</td>
                    <td>${getStatusText(analysis.categoryScores.bestPractices)}</td>
                    <td>High</td>
                    <td>${analysis.categoryScores.bestPractices < 70 ? 'Critical' : 'Medium'}</td>
                </tr>
                <tr>
                    <td>Overall Performance</td>
                    <td>${analysis.categoryScores.performance}/100</td>
                    <td>${getStatusText(analysis.categoryScores.performance)}</td>
                    <td>High</td>
                    <td>${analysis.categoryScores.performance < 70 ? 'Critical' : 'Medium'}</td>
                </tr>
                <tr>
                    <td>Meta Tags & Descriptions</td>
                    <td>${analysis.categoryScores.metaTags}/100</td>
                    <td>${getStatusText(analysis.categoryScores.metaTags)}</td>
                    <td>High</td>
                    <td>${analysis.categoryScores.metaTags < 70 ? 'Critical' : 'Medium'}</td>
                </tr>
                <tr>
                    <td>On-Page Score</td>
                    <td>${analysis.categoryScores.onPageScore || 0}/100</td>
                    <td>${getStatusText(analysis.categoryScores.onPageScore || 0)}</td>
                    <td>Medium</td>
                    <td>${(analysis.categoryScores.onPageScore || 0) < 70 ? 'High' : 'Low'}</td>
                </tr>
                <tr>
                    <td>General SEO Factors</td>
                    <td>${analysis.categoryScores.seo}/100</td>
                    <td>${getStatusText(analysis.categoryScores.seo)}</td>
                    <td>Medium</td>
                    <td>${analysis.categoryScores.seo < 70 ? 'High' : 'Low'}</td>
                </tr>
                <tr>
                    <td>Technical SEO</td>
                    <td>${analysis.categoryScores.technicalSEO}/100</td>
                    <td>${getStatusText(analysis.categoryScores.technicalSEO)}</td>
                    <td>Medium</td>
                    <td>${analysis.categoryScores.technicalSEO < 70 ? 'High' : 'Low'}</td>
                </tr>
                <tr>
                    <td>Accessibility Compliance</td>
                    <td>${analysis.categoryScores.accessibility}/100</td>
                    <td>${getStatusText(analysis.categoryScores.accessibility)}</td>
                    <td>Medium</td>
                    <td>${analysis.categoryScores.accessibility < 70 ? 'High' : 'Low'}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- DETAILED ANALYSIS -->
    <div class="page-break"></div>
    <div id="detailed-analysis">
        <h2>Detailed Category Analysis</h2>
        
        <h3>Content Optimization (${analysis.categoryScores.contentOptimization}/100)</h3>
        <p>${getCategoryAnalysis('content', analysis.categoryScores.contentOptimization)}</p>
        
        <h3>SEO Best Practices (${analysis.categoryScores.bestPractices}/100)</h3>
        <p>${getCategoryAnalysis('bestPractices', analysis.categoryScores.bestPractices)}</p>
        
        <h3>Overall Performance (${analysis.categoryScores.performance}/100)</h3>
        <p>${getCategoryAnalysis('performance', analysis.categoryScores.performance)}</p>
        
        <h3>Meta Tags & Descriptions (${analysis.categoryScores.metaTags}/100)</h3>
        <p>${getCategoryAnalysis('metaTags', analysis.categoryScores.metaTags)}</p>
        
        <h3>On-Page Score (${analysis.categoryScores.onPageScore || 0}/100)</h3>
        <p>${getCategoryAnalysis('onPage', analysis.categoryScores.onPageScore || 0)}</p>
        
        <h3>General SEO Factors (${analysis.categoryScores.seo}/100)</h3>
        <p>${getCategoryAnalysis('seo', analysis.categoryScores.seo)}</p>
        
        <h3>Technical SEO (${analysis.categoryScores.technicalSEO}/100)</h3>
        <p>${getCategoryAnalysis('technical', analysis.categoryScores.technicalSEO)}</p>
        
        <h3>Accessibility Compliance (${analysis.categoryScores.accessibility}/100)</h3>
        <p>${getCategoryAnalysis('accessibility', analysis.categoryScores.accessibility)}</p>
    </div>

    <!-- OPTIMIZATION STRATEGY -->
    <div class="page-break"></div>
    <div id="optimization-strategy">
        <h2>Detailed Optimization Strategy</h2>
        
        <h3>STRATEGIC APPROACH TO SEO IMPROVEMENT</h3>
        <p>This systematic approach to SEO optimization focuses on high-impact improvements that will deliver the most significant results for your website's search engine performance. The strategy is prioritized based on impact, implementation difficulty, and resource requirements.</p>
        
        <h3>PRIORITY FOCUS AREAS</h3>
        <ol>
            <li><strong>Critical Issues (${analysis.issues.filter(i => i.severity === 'critical').length} items):</strong> Immediate attention required for fundamental SEO health</li>
            <li><strong>High Priority Issues (${analysis.issues.filter(i => i.severity === 'warning').length} items):</strong> Significant impact on search performance and user experience</li>
            <li><strong>Medium Priority Issues (${analysis.issues.filter(i => i.severity === 'info').length} items):</strong> Good optimization opportunities for enhanced performance</li>
            <li><strong>Low Priority Issues (0 items):</strong> Fine-tuning for optimal SEO performance</li>
        </ol>
    </div>

    <!-- PRIORITY RECOMMENDATIONS -->
    <div class="page-break"></div>
    <div id="priority-recommendations">
        <h2>Priority Optimization Recommendations</h2>
        
        ${analysis.suggestions?.map((suggestion, index) => `
            <div class="recommendation-box">
                <h3>RECOMMENDATION ${index + 1}: ${suggestion.title.toUpperCase()}</h3>
                
                <h4>Overview:</h4>
                <p>${suggestion.description}</p>
                
                <h4>Expected Benefits:</h4>
                <p>This improvement will enhance your search engine rankings, improve user experience, and increase organic traffic to your website.</p>
                
                ${suggestion.suggestedCode ? `
                <h4>Implementation Code:</h4>
                <pre><code>${suggestion.suggestedCode}</code></pre>
                ` : ''}
                
                ${suggestion.explanation ? `
                <h4>Technical Explanation:</h4>
                <p>${suggestion.explanation}</p>
                ` : ''}
                
                <h4>Implementation Priority:</h4>
                <p>${getImplementationPriority(index)}</p>
            </div>
        `).join('') || '<p>No specific recommendations available at this time.</p>'}
    </div>

    <!-- IMPLEMENTATION GUIDE -->
    <div class="page-break"></div>
    <div id="implementation-guide">
        <h2>Implementation Guide</h2>
        
        <h3>Code Examples & Implementation</h3>
        <p>Detailed code examples and implementation instructions for the most critical improvements.</p>
        
        <h4>1. Meta Tags Optimization</h4>
        <pre><code>&lt;!-- Essential Meta Tags --&gt;
&lt;meta charset="UTF-8"&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
&lt;meta name="description" content="Your compelling meta description (150-160 characters)"&gt;
&lt;meta name="keywords" content="relevant, keywords, for, your, content"&gt;
&lt;meta name="author" content="Your Name"&gt;
&lt;meta name="robots" content="index, follow"&gt;

&lt;!-- Open Graph Tags for Social Media --&gt;
&lt;meta property="og:title" content="Your Page Title"&gt;
&lt;meta property="og:description" content="Your page description"&gt;
&lt;meta property="og:image" content="https://yoursite.com/image.jpg"&gt;
&lt;meta property="og:url" content="https://yoursite.com/page"&gt;
&lt;meta property="og:type" content="website"&gt;

&lt;!-- Twitter Card Tags --&gt;
&lt;meta name="twitter:card" content="summary_large_image"&gt;
&lt;meta name="twitter:title" content="Your Page Title"&gt;
&lt;meta name="twitter:description" content="Your page description"&gt;
&lt;meta name="twitter:image" content="https://yoursite.com/image.jpg"&gt;</code></pre>

        <h4>2. Performance Optimization</h4>
        <pre><code>&lt;!-- Image Optimization --&gt;
&lt;img src="image.jpg" alt="Descriptive alt text" loading="lazy" width="800" height="600"&gt;

&lt;!-- CSS Optimization --&gt;
&lt;link rel="preload" href="critical.css" as="style"&gt;
&lt;link rel="stylesheet" href="styles.css"&gt;

&lt;!-- JavaScript Optimization --&gt;
&lt;script src="script.js" defer&gt;&lt;/script&gt;

&lt;!-- Resource Hints --&gt;
&lt;link rel="dns-prefetch" href="//fonts.googleapis.com"&gt;
&lt;link rel="preconnect" href="https://fonts.gstatic.com" crossorigin&gt;</code></pre>

        <h4>3. Structured Data Implementation</h4>
        <pre><code>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Your Website Name",
  "description": "Your website description",
  "url": "https://yoursite.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://yoursite.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
&lt;/script&gt;</code></pre>
    </div>

    <!-- TECHNICAL APPENDIX -->
    <div class="page-break"></div>
    <div id="technical-appendix">
        <h2>Technical Appendix</h2>
        
        <h3>Analysis Metadata</h3>
        <table>
            <tr><td><strong>Analysis ID:</strong></td><td>${analysis.id}</td></tr>
            <tr><td><strong>User ID:</strong></td><td>${analysis.userId || 'N/A'}</td></tr>
            <tr><td><strong>Analysis Timestamp:</strong></td><td>${new Date(analysis.timestamp).toLocaleString()}</td></tr>
            <tr><td><strong>Website URL:</strong></td><td>${analysis.url}</td></tr>
            <tr><td><strong>Total Issues Found:</strong></td><td>${analysis.issues.length}</td></tr>
            <tr><td><strong>Total AI Suggestions:</strong></td><td>${analysis.suggestions?.length || 0}</td></tr>
            <tr><td><strong>Overall Health Score:</strong></td><td>${analysis.healthScore}/100</td></tr>
        </table>

        <h3>Category Score Breakdown</h3>
        <table>
            <tr><td><strong>Content Optimization:</strong></td><td>${analysis.categoryScores.contentOptimization}/100</td></tr>
            <tr><td><strong>SEO Best Practices:</strong></td><td>${analysis.categoryScores.bestPractices}/100</td></tr>
            <tr><td><strong>Overall Performance:</strong></td><td>${analysis.categoryScores.performance}/100</td></tr>
            <tr><td><strong>Meta Tags & Descriptions:</strong></td><td>${analysis.categoryScores.metaTags}/100</td></tr>
            <tr><td><strong>On-Page Score:</strong></td><td>${analysis.categoryScores.onPageScore || 0}/100</td></tr>
            <tr><td><strong>General SEO Factors:</strong></td><td>${analysis.categoryScores.seo}/100</td></tr>
            <tr><td><strong>Technical SEO:</strong></td><td>${analysis.categoryScores.technicalSEO}/100</td></tr>
            <tr><td><strong>Accessibility Compliance:</strong></td><td>${analysis.categoryScores.accessibility}/100</td></tr>
        </table>
    </div>

    <!-- DETAILED ISSUES BREAKDOWN -->
    <div class="page-break"></div>
    <div id="detailed-issues">
        <h2>Detailed Issues Breakdown</h2>
        
        <h3>Issue Analysis by Category</h3>
        <p>This section provides a comprehensive breakdown of all identified issues, organized by category and priority level. Each issue includes detailed descriptions, business impact assessments, and specific implementation recommendations.</p>
        
        ${analysis.issues.length > 0 ? analysis.issues.map((issue, index) => `
            <div class="issue-details">
                <h4>Issue ${index + 1}: ${issue.title}</h4>
                <p><strong>Category:</strong> ${issue.category}</p>
                <p><strong>Severity:</strong> ${issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}</p>
                <p><strong>Impact Score:</strong> ${issue.impact}/100</p>
                <p><strong>Description:</strong> ${issue.description}</p>
                ${issue.element ? `<p><strong>Affected Element:</strong> ${issue.element}</p>` : ''}
                <p><strong>Business Impact:</strong> This issue ${issue.impact >= 80 ? 'significantly' : issue.impact >= 60 ? 'moderately' : 'slightly'} affects your website's SEO performance and user experience.</p>
                <p><strong>Recommended Action:</strong> ${getRecommendedAction(issue.severity, issue.category)}</p>
                <p><strong>Implementation Priority:</strong> ${getImplementationPriority(issue.severity)}</p>
            </div>
        `).join('') : `
            <div class="success-box">
                <h3>No Issues Found</h3>
                <p>Excellent! No SEO issues were identified in this analysis. Your website demonstrates strong SEO fundamentals.</p>
            </div>
        `}
        
        <h3>Issue Summary by Severity</h3>
        <table>
            <thead>
                <tr>
                    <th>Severity Level</th>
                    <th>Count</th>
                    <th>Total Impact</th>
                    <th>Priority</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Critical Issues</td>
                    <td>${analysis.issues.filter(i => i.severity === 'critical').length}</td>
                    <td>${analysis.issues.filter(i => i.severity === 'critical').reduce((sum, issue) => sum + issue.impact, 0)}</td>
                    <td>Immediate</td>
                </tr>
                <tr>
                    <td>Warning Issues</td>
                    <td>${analysis.issues.filter(i => i.severity === 'warning').length}</td>
                    <td>${analysis.issues.filter(i => i.severity === 'warning').reduce((sum, issue) => sum + issue.impact, 0)}</td>
                    <td>High</td>
                </tr>
                <tr>
                    <td>Information Issues</td>
                    <td>${analysis.issues.filter(i => i.severity === 'info').length}</td>
                    <td>${analysis.issues.filter(i => i.severity === 'info').reduce((sum, issue) => sum + issue.impact, 0)}</td>
                    <td>Medium</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- COMPREHENSIVE RECOMMENDATIONS -->
    <div class="page-break"></div>
    <div id="comprehensive-recommendations">
        <h2>Comprehensive AI Recommendations</h2>
        
        <div class="detailed-section">
            <h3>Implementation Strategy</h3>
            <p>These AI-powered recommendations are prioritized based on impact, implementation difficulty, and resource requirements. Each recommendation includes detailed implementation steps, expected outcomes, and technical specifications.</p>
        </div>
        
        ${analysis.suggestions?.length > 0 ? analysis.suggestions.map((suggestion, index) => `
            <div class="recommendation-box">
                <h3>Recommendation ${index + 1}: ${suggestion.title}</h3>
                
                <h4>Overview</h4>
                <p>${suggestion.description}</p>
                
                <h4>Expected Benefits</h4>
                <ul>
                    <li>Improved search engine rankings</li>
                    <li>Enhanced user experience</li>
                    <li>Better page load performance</li>
                    <li>Increased organic traffic</li>
                    <li>Higher conversion rates</li>
                </ul>
                
                <h4>Implementation Steps</h4>
                <ol>
                    <li>Review current implementation</li>
                    <li>Prepare necessary resources</li>
                    <li>Implement recommended changes</li>
                    <li>Test and validate improvements</li>
                    <li>Monitor performance metrics</li>
                </ol>
                
                ${suggestion.suggestedCode ? `
                <h4>Implementation Code</h4>
                <pre><code>${suggestion.suggestedCode}</code></pre>
                ` : ''}
                
                ${suggestion.explanation ? `
                <h4>Technical Explanation</h4>
                <p>${suggestion.explanation}</p>
                ` : ''}
                
                <h4>Timeline & Resources</h4>
                <p><strong>Estimated Time:</strong> ${getEstimatedTime(suggestion.title)}</p>
                <p><strong>Difficulty Level:</strong> ${getDifficultyLevel(suggestion.title)}</p>
                <p><strong>Required Skills:</strong> ${getRequiredSkills(suggestion.title)}</p>
            </div>
        `).join('') : `
            <div class="success-box">
                <h3>No AI Recommendations Available</h3>
                <p>No specific AI recommendations were generated for this analysis. This may indicate that your website is already well-optimized or that additional data is needed for AI analysis.</p>
            </div>
        `}
        
        <h3>Recommendation Priority Matrix</h3>
        <table>
            <thead>
                <tr>
                    <th>Priority Level</th>
                    <th>Impact</th>
                    <th>Effort</th>
                    <th>Timeline</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>High Priority</td>
                    <td>High Impact</td>
                    <td>Low Effort</td>
                    <td>1-2 weeks</td>
                </tr>
                <tr>
                    <td>Medium Priority</td>
                    <td>Medium Impact</td>
                    <td>Medium Effort</td>
                    <td>2-4 weeks</td>
                </tr>
                <tr>
                    <td>Low Priority</td>
                    <td>Low Impact</td>
                    <td>High Effort</td>
                    <td>1-3 months</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- PERFORMANCE MONITORING -->
    <div class="page-break"></div>
    <div id="performance-monitoring">
        <h2>Performance Monitoring & Analytics</h2>
        
        <h3>Key Performance Indicators (KPIs)</h3>
        <p>Track these essential metrics to measure the success of your SEO optimization efforts:</p>
        
        <table>
            <thead>
                <tr>
                    <th>Metric</th>
                    <th>Current Value</th>
                    <th>Target Value</th>
                    <th>Measurement Frequency</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Overall SEO Health Score</td>
                    <td>${analysis.healthScore}/100</td>
                    <td>80+/100</td>
                    <td>Monthly</td>
                </tr>
                <tr>
                    <td>Page Load Speed</td>
                    <td>${analysis.categoryScores.performance}/100</td>
                    <td>90+/100</td>
                    <td>Weekly</td>
                </tr>
                <tr>
                    <td>Mobile Usability</td>
                    <td>${analysis.categoryScores.accessibility}/100</td>
                    <td>95+/100</td>
                    <td>Monthly</td>
                </tr>
                <tr>
                    <td>Content Quality Score</td>
                    <td>${analysis.categoryScores.contentOptimization}/100</td>
                    <td>85+/100</td>
                    <td>Monthly</td>
                </tr>
                <tr>
                    <td>Technical SEO Score</td>
                    <td>${analysis.categoryScores.technicalSEO}/100</td>
                    <td>90+/100</td>
                    <td>Monthly</td>
                </tr>
            </tbody>
        </table>
        
        <h3>Advanced Analytics Dashboard</h3>
        <div class="analytics-section">
            <h4>Traffic Analysis</h4>
            <ul>
                <li><strong>Organic Traffic Growth:</strong> Track month-over-month organic search traffic</li>
                <li><strong>Keyword Rankings:</strong> Monitor position changes for target keywords</li>
                <li><strong>Click-Through Rates:</strong> Measure CTR improvements in search results</li>
                <li><strong>Bounce Rate:</strong> Track user engagement and page quality</li>
            </ul>
            
            <h4>Technical Performance</h4>
            <ul>
                <li><strong>Core Web Vitals:</strong> Monitor LCP, FID, and CLS metrics</li>
                <li><strong>Page Speed:</strong> Track loading times across devices</li>
                <li><strong>Mobile Performance:</strong> Ensure mobile-first optimization</li>
                <li><strong>Crawlability:</strong> Monitor search engine crawling efficiency</li>
            </ul>
        </div>
        
        <h3>Monitoring Tools & Resources</h3>
        <div class="tools-grid">
            <div class="tool-category">
                <h4>Search Engine Tools</h4>
                <ul>
                    <li><strong>Google Search Console:</strong> Monitor search performance and indexing status</li>
                    <li><strong>Google Analytics:</strong> Track user behavior and traffic patterns</li>
                    <li><strong>Bing Webmaster Tools:</strong> Monitor Bing search performance</li>
                </ul>
            </div>
            
            <div class="tool-category">
                <h4>Performance Tools</h4>
                <ul>
                    <li><strong>PageSpeed Insights:</strong> Measure page load performance</li>
                    <li><strong>Mobile-Friendly Test:</strong> Ensure mobile optimization</li>
                    <li><strong>Rich Results Test:</strong> Validate structured data implementation</li>
                </ul>
            </div>
            
            <div class="tool-category">
                <h4>SEO Analysis Tools</h4>
                <ul>
                    <li><strong>Lighthouse:</strong> Comprehensive performance auditing</li>
                    <li><strong>GTmetrix:</strong> Detailed performance analysis</li>
                    <li><strong>SEMrush:</strong> Competitive SEO analysis</li>
                </ul>
            </div>
        </div>
        
        <h3>Reporting Schedule & Frequency</h3>
        <table>
            <thead>
                <tr>
                    <th>Report Type</th>
                    <th>Frequency</th>
                    <th>Key Metrics</th>
                    <th>Stakeholders</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Technical Performance</td>
                    <td>Weekly</td>
                    <td>Page speed, Core Web Vitals, Mobile usability</td>
                    <td>Development team, SEO team</td>
                </tr>
                <tr>
                    <td>SEO Health Check</td>
                    <td>Monthly</td>
                    <td>Health score, Issues, Recommendations</td>
                    <td>SEO team, Marketing team</td>
                </tr>
                <tr>
                    <td>Traffic Analysis</td>
                    <td>Monthly</td>
                    <td>Organic traffic, Rankings, CTR</td>
                    <td>Marketing team, Management</td>
                </tr>
                <tr>
                    <td>Strategic Review</td>
                    <td>Quarterly</td>
                    <td>Competitive analysis, Strategy updates</td>
                    <td>Management, SEO team</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- CONCLUSION -->
    <div class="page-break"></div>
    <div id="conclusion">
        <h2>Conclusion & Next Steps</h2>
        
        <div class="success-box">
            <h3>Executive Summary</h3>
            <p>This comprehensive SEO analysis has identified ${analysis.issues.length} optimization opportunities across ${Object.keys(analysis.categoryScores).length} key performance categories. With an overall health score of ${analysis.healthScore}/100, your website has ${analysis.healthScore >= 70 ? 'good' : analysis.healthScore >= 50 ? 'moderate' : 'significant'} potential for improvement.</p>
            
            <h4>Key Findings Summary</h4>
            <ul>
                <li><strong>Critical Issues:</strong> ${analysis.issues.filter(i => i.severity === 'critical').length} requiring immediate attention</li>
                <li><strong>High Priority Issues:</strong> ${analysis.issues.filter(i => i.severity === 'warning').length} for short-term improvement</li>
                <li><strong>Optimization Opportunities:</strong> ${analysis.issues.filter(i => i.severity === 'info').length} for long-term enhancement</li>
                <li><strong>AI Recommendations:</strong> ${analysis.suggestions?.length || 0} actionable suggestions provided</li>
            </ul>
        </div>

        <h3>Strategic Implementation Roadmap</h3>
        <div class="detailed-section">
            <h4>Phase 1: Critical Issues (Weeks 1-2)</h4>
            <p>Address all critical issues identified in this report to establish a solid SEO foundation.</p>
            <ul>
                <li>Fix critical technical issues</li>
                <li>Implement essential meta tags</li>
                <li>Resolve accessibility problems</li>
                <li>Optimize page load speed</li>
            </ul>
            
            <h4>Phase 2: High Priority Improvements (Weeks 3-6)</h4>
            <p>Implement high-priority recommendations to improve overall performance.</p>
            <ul>
                <li>Enhance content optimization</li>
                <li>Improve user experience</li>
                <li>Implement structured data</li>
                <li>Optimize for mobile devices</li>
            </ul>
            
            <h4>Phase 3: Advanced Optimization (Months 2-3)</h4>
            <p>Focus on advanced SEO techniques and long-term improvements.</p>
            <ul>
                <li>Content strategy development</li>
                <li>Advanced technical optimization</li>
                <li>Performance monitoring setup</li>
                <li>Competitive analysis and benchmarking</li>
            </ul>
        </div>

        <h3>Expected Outcomes & ROI</h3>
        <p>Following the recommendations in this report should result in:</p>
        <ul>
            <li><strong>Improved Search Rankings:</strong> 20-40% improvement in search engine visibility</li>
            <li><strong>Increased Organic Traffic:</strong> 15-30% growth in organic search traffic</li>
            <li><strong>Better User Experience:</strong> Reduced bounce rate and increased engagement</li>
            <li><strong>Enhanced Performance:</strong> Faster page load times and better mobile experience</li>
            <li><strong>Higher Conversion Rates:</strong> Improved user journey and conversion optimization</li>
        </ul>

        <h3>Success Metrics & KPIs</h3>
        <table>
            <thead>
                <tr>
                    <th>Metric</th>
                    <th>Current</th>
                    <th>3-Month Target</th>
                    <th>6-Month Target</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>SEO Health Score</td>
                    <td>${analysis.healthScore}/100</td>
                    <td>70+/100</td>
                    <td>85+/100</td>
                </tr>
                <tr>
                    <td>Page Load Speed</td>
                    <td>${analysis.categoryScores.performance}/100</td>
                    <td>80+/100</td>
                    <td>90+/100</td>
                </tr>
                <tr>
                    <td>Mobile Usability</td>
                    <td>${analysis.categoryScores.accessibility}/100</td>
                    <td>85+/100</td>
                    <td>95+/100</td>
                </tr>
                <tr>
                    <td>Content Quality</td>
                    <td>${analysis.categoryScores.contentOptimization}/100</td>
                    <td>75+/100</td>
                    <td>90+/100</td>
                </tr>
            </tbody>
        </table>

        <div class="highlight-box">
            <h3>Next Steps & Contact Information</h3>
            <p><strong>Immediate Actions:</strong> Begin with critical issues and high-priority recommendations</p>
            <p><strong>Timeline:</strong> Expect to see initial improvements within 2-4 weeks</p>
            <p><strong>Monitoring:</strong> Track progress using the KPIs outlined in this report</p>
            <p><strong>Support:</strong> For questions about implementation or technical assistance</p>
            <p><strong>Report Generated:</strong> ${currentDate}</p>
            <p><strong>Report ID:</strong> ${analysis.id}</p>
            <p><strong>Analysis Date:</strong> ${analysisDate}</p>
        </div>
    </div>
</body>
</html>`;
}

// Helper functions
function getScoreColor(score: number): string {
  if (score >= 80) return '#10B981'; // Green
  if (score >= 60) return '#F59E0B'; // Orange
  return '#EF4444'; // Red
}

function getStatusText(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Needs Work';
  return 'Critical';
}

function getPerformanceLevel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Needs Work';
  return 'Critical';
}

function getEstimatedTotalTime(issues: any[]): string {
  const totalHours = issues.reduce((sum, issue) => {
    switch (issue.severity) {
      case 'critical': return sum + 2;
      case 'warning': return sum + 1;
      case 'info': return sum + 0.5;
      default: return sum;
    }
  }, 0);
  
  if (totalHours < 1) return '30m';
  if (totalHours < 2) return '1h 30m';
  return `${Math.floor(totalHours)}h ${Math.round((totalHours % 1) * 60)}m`;
}

function getCategoryAnalysis(category: string, score: number): string {
  const analyses = {
    content: {
      high: 'Excellent content optimization with strong keyword integration and user-focused structure.',
      medium: 'Good content foundation with opportunities for better keyword optimization and user engagement.',
      low: 'Content optimization needs significant improvement for better search engine visibility.'
    },
    bestPractices: {
      high: 'Excellent adherence to SEO best practices with modern optimization techniques.',
      medium: 'Good SEO practices in place with room for enhancement in technical implementation.',
      low: 'SEO best practices need substantial improvement for optimal performance.'
    },
    performance: {
      high: 'Excellent performance metrics with fast loading times and optimal user experience.',
      medium: 'Good performance foundation with opportunities for speed and efficiency improvements.',
      low: 'Performance optimization is critical for user experience and search rankings.'
    },
    metaTags: {
      high: 'Excellent meta tag implementation with compelling descriptions and proper structure.',
      medium: 'Good meta tag foundation with opportunities for better optimization.',
      low: 'Meta tag optimization is essential for search result appearance and click-through rates.'
    },
    onPage: {
      high: 'Excellent on-page optimization with proper structure and content organization.',
      medium: 'Good on-page foundation with opportunities for enhanced optimization.',
      low: 'On-page optimization needs significant improvement for better search visibility.'
    },
    seo: {
      high: 'Excellent overall SEO implementation with comprehensive optimization strategies.',
      medium: 'Good SEO foundation with opportunities for enhanced performance.',
      low: 'Overall SEO optimization requires substantial improvement for better rankings.'
    },
    technical: {
      high: 'Excellent technical SEO implementation with proper structure and optimization.',
      medium: 'Good technical foundation with minor improvements needed.',
      low: 'Technical SEO optimization is critical for search engine crawling and indexing.'
    },
    accessibility: {
      high: 'Excellent accessibility compliance with inclusive design and proper implementation.',
      medium: 'Good accessibility foundation with opportunities for enhanced compliance.',
      low: 'Accessibility optimization is important for user experience and search rankings.'
    }
  };

  const level = score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low';
  return analyses[category]?.[level] || 'Analysis not available for this category.';
}

function getImplementationPriority(index: number): string {
  const priorities = [
    'High Priority - Implement within 1 week',
    'Medium Priority - Implement within 2-3 weeks',
    'Low Priority - Implement within 1-2 months'
  ];
  return priorities[index] || 'Consider for future implementation';
}

function getRecommendedAction(severity: string, category: string): string {
  const actions = {
    critical: {
      metaTags: 'Immediately implement proper meta tags and descriptions',
      performance: 'Urgently optimize page load speed and performance',
      accessibility: 'Fix accessibility issues to comply with standards',
      content: 'Address content quality and optimization issues',
      technical: 'Resolve critical technical SEO problems'
    },
    warning: {
      metaTags: 'Improve meta tag optimization within 2 weeks',
      performance: 'Enhance performance optimization',
      accessibility: 'Improve accessibility compliance',
      content: 'Enhance content quality and structure',
      technical: 'Address technical SEO improvements'
    },
    info: {
      metaTags: 'Consider advanced meta tag optimization',
      performance: 'Fine-tune performance optimization',
      accessibility: 'Enhance accessibility features',
      content: 'Optimize content for better engagement',
      technical: 'Implement advanced technical SEO features'
    }
  };
  
  return actions[severity]?.[category] || 'Review and implement appropriate improvements';
}

function getEstimatedTime(title: string): string {
  if (title.toLowerCase().includes('meta')) return '2-4 hours';
  if (title.toLowerCase().includes('performance')) return '4-8 hours';
  if (title.toLowerCase().includes('content')) return '1-2 days';
  if (title.toLowerCase().includes('technical')) return '2-4 days';
  return '1-3 days';
}

function getDifficultyLevel(title: string): string {
  if (title.toLowerCase().includes('meta')) return 'Beginner';
  if (title.toLowerCase().includes('performance')) return 'Intermediate';
  if (title.toLowerCase().includes('content')) return 'Intermediate';
  if (title.toLowerCase().includes('technical')) return 'Advanced';
  return 'Intermediate';
}

function getRequiredSkills(title: string): string {
  if (title.toLowerCase().includes('meta')) return 'Basic HTML knowledge';
  if (title.toLowerCase().includes('performance')) return 'Web development, optimization techniques';
  if (title.toLowerCase().includes('content')) return 'Content writing, SEO knowledge';
  if (title.toLowerCase().includes('technical')) return 'Advanced web development, SEO expertise';
  return 'Web development, SEO knowledge';
}
