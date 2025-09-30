/**
 * Professional PDF Generator for SEO Analysis Reports
 * Uses browser's print functionality with optimized CSS
 */

class SEOReportPDFGenerator {
    constructor() {
        this.reportData = null;
        this.template = null;
    }

    /**
     * Generate comprehensive SEO report PDF
     */
    async generateComprehensiveReport(analysisData) {
        this.reportData = analysisData;
        
        // Create optimized HTML content
        const htmlContent = this.createReportHTML();
        
        // Open in new window for printing
        const printWindow = window.open('', '_blank', 'width=800,height=600');
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        
        // Wait for content to load
        await this.waitForContent(printWindow);
        
        // Trigger print dialog
        printWindow.print();
        
        return true;
    }

    /**
     * Create comprehensive report HTML
     */
    createReportHTML() {
        const data = this.reportData;
        const currentDate = new Date().toLocaleDateString();
        
        return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SEO Analysis Report - ${new URL(data.url).hostname}</title>
    <style>
        ${this.getPrintStyles()}
    </style>
</head>
<body>
    <!-- Cover Page -->
    <div class="cover-page no-break">
        <h1>SEO Analysis Report</h1>
        <div class="score-display">Health Score: ${data.healthScore}/100</div>
        <p><strong>Website:</strong> ${data.url}</p>
        <p><strong>Analysis Date:</strong> ${currentDate}</p>
        <p><strong>Report ID:</strong> ${data.id}</p>
    </div>

    <!-- Executive Summary -->
    <div class="page-break"></div>
    <div class="executive-summary no-break">
        <h2>Executive Summary</h2>
        <p>This comprehensive SEO analysis reveals a health score of <strong>${data.healthScore}/100</strong> for <strong>${new URL(data.url).hostname}</strong>. The analysis identified <strong>${data.issues.length}</strong> issues across various SEO categories, with <strong>${data.issues.filter(i => i.severity === 'critical').length}</strong> critical issues requiring immediate attention.</p>
        <p>Key recommendations include optimizing meta tags, improving page speed, and enhancing content structure to achieve better search engine rankings and user experience.</p>
    </div>

    <!-- Performance Overview -->
    <div class="page-break"></div>
    <h2>Performance Overview</h2>
    <div class="score-circles">
        <div class="score-circle" style="background: ${this.getScoreColor(data.categoryScores.metaTags)};">${data.categoryScores.metaTags}</div>
        <div class="score-circle" style="background: ${this.getScoreColor(data.categoryScores.pageSpeed)};">${data.categoryScores.pageSpeed}</div>
        <div class="score-circle" style="background: ${this.getScoreColor(data.categoryScores.contentOptimization)};">${data.categoryScores.contentOptimization}</div>
        <div class="score-circle" style="background: ${this.getScoreColor(data.categoryScores.technicalSEO)};">${data.categoryScores.technicalSEO}</div>
    </div>
    
    <table>
        <thead>
            <tr>
                <th>Category</th>
                <th>Score</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Meta Tags</td>
                <td>${data.categoryScores.metaTags}/100</td>
                <td>${this.getStatusText(data.categoryScores.metaTags)}</td>
            </tr>
            <tr>
                <td>Page Speed</td>
                <td>${data.categoryScores.pageSpeed}/100</td>
                <td>${this.getStatusText(data.categoryScores.pageSpeed)}</td>
            </tr>
            <tr>
                <td>Content Optimization</td>
                <td>${data.categoryScores.contentOptimization}/100</td>
                <td>${this.getStatusText(data.categoryScores.contentOptimization)}</td>
            </tr>
            <tr>
                <td>Technical SEO</td>
                <td>${data.categoryScores.technicalSEO}/100</td>
                <td>${this.getStatusText(data.categoryScores.technicalSEO)}</td>
            </tr>
            <tr>
                <td>Performance</td>
                <td>${data.categoryScores.performance}/100</td>
                <td>${this.getStatusText(data.categoryScores.performance)}</td>
            </tr>
            <tr>
                <td>Accessibility</td>
                <td>${data.categoryScores.accessibility}/100</td>
                <td>${this.getStatusText(data.categoryScores.accessibility)}</td>
            </tr>
            <tr>
                <td>Best Practices</td>
                <td>${data.categoryScores.bestPractices}/100</td>
                <td>${this.getStatusText(data.categoryScores.bestPractices)}</td>
            </tr>
        </tbody>
    </table>

    <!-- Issues Analysis -->
    <div class="page-break"></div>
    <h2>Issues Analysis</h2>
    
    ${this.generateIssuesSection(data.issues)}

    <!-- AI Recommendations -->
    ${data.suggestions && data.suggestions.length > 0 ? `
    <div class="page-break"></div>
    <h2>AI-Powered Recommendations</h2>
    ${data.suggestions.map((suggestion, index) => `
        <h3>${index + 1}. ${suggestion.title}</h3>
        <p>${suggestion.description}</p>
        ${suggestion.suggestedCode ? `<pre><code>${suggestion.suggestedCode}</code></pre>` : ''}
        ${suggestion.explanation ? `<p><strong>Explanation:</strong> ${suggestion.explanation}</p>` : ''}
    `).join('')}
    ` : ''}

    <!-- Detailed Suggestions -->
    ${data.detailedSuggestions && data.detailedSuggestions.length > 0 ? `
    <div class="page-break"></div>
    <h2>Detailed Implementation Guide</h2>
    ${data.detailedSuggestions.map((suggestion, index) => `
        <h3>${index + 1}. ${suggestion.title}</h3>
        <p>${suggestion.description}</p>
        ${suggestion.priority ? `<p><strong>Priority:</strong> ${suggestion.priority}</p>` : ''}
        ${suggestion.estimatedTime ? `<p><strong>Estimated Time:</strong> ${suggestion.estimatedTime}</p>` : ''}
    `).join('')}
    ` : ''}

    <!-- Insight Report -->
    ${data.insightReport ? `
    <div class="page-break"></div>
    <h2>Insight Report</h2>
    <p>${data.insightReport.summary}</p>
    
    ${data.insightReport.keyFindings ? `
    <h3>Key Findings</h3>
    <ul>
        ${data.insightReport.keyFindings.map(finding => `<li>${finding}</li>`).join('')}
    </ul>
    ` : ''}
    
    ${data.insightReport.recommendations ? `
    <h3>Recommendations</h3>
    <ul>
        ${data.insightReport.recommendations.map(rec => `<li>${rec}</li>`).join('')}
    </ul>
    ` : ''}
    ` : ''}

    <!-- Action Plan -->
    <div class="page-break"></div>
    <h2>Action Plan & Roadmap</h2>
    <table>
        <thead>
            <tr>
                <th>Priority</th>
                <th>Action Item</th>
                <th>Category</th>
                <th>Impact</th>
            </tr>
        </thead>
        <tbody>
            ${data.issues.map(issue => `
                <tr>
                    <td>${issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}</td>
                    <td>${issue.title}</td>
                    <td>${issue.category}</td>
                    <td>${issue.impact}%</td>
                </tr>
            `).join('')}
        </tbody>
    </table>

    <!-- Technical Appendix -->
    <div class="page-break"></div>
    <h2>Technical Appendix</h2>
    
    <h3>Analysis Metadata</h3>
    <table>
        <tr><td><strong>Analysis ID:</strong></td><td>${data.id}</td></tr>
        <tr><td><strong>User ID:</strong></td><td>${data.userId || 'N/A'}</td></tr>
        <tr><td><strong>Timestamp:</strong></td><td>${new Date(data.timestamp).toLocaleString()}</td></tr>
        <tr><td><strong>Total Issues:</strong></td><td>${data.issues.length}</td></tr>
        <tr><td><strong>Total Suggestions:</strong></td><td>${data.suggestions?.length || 0}</td></tr>
    </table>

    <!-- Footer -->
    <div class="page-break"></div>
    <div style="text-align: center; font-size: 9pt; color: #666; margin-top: 24pt;">
        <p>This report was generated by SEO Analysis Tool</p>
        <p>Report generated on: ${currentDate}</p>
    </div>
</body>
</html>`;
    }

    /**
     * Generate issues section HTML
     */
    generateIssuesSection(issues) {
        const criticalIssues = issues.filter(i => i.severity === 'critical');
        const warningIssues = issues.filter(i => i.severity === 'warning');
        const infoIssues = issues.filter(i => i.severity === 'info');

        let html = '';

        if (criticalIssues.length > 0) {
            html += '<h3>Critical Issues (Immediate Action Required)</h3>';
            criticalIssues.forEach(issue => {
                html += `
                <div class="critical">
                    <h4>${issue.title}</h4>
                    <p>${issue.description}</p>
                    <p><strong>Impact:</strong> ${issue.impact}%</p>
                    ${issue.element ? `<p><strong>Element:</strong> ${issue.element}</p>` : ''}
                </div>`;
            });
        }

        if (warningIssues.length > 0) {
            html += '<h3>Warning Issues (Should Be Addressed)</h3>';
            warningIssues.forEach(issue => {
                html += `
                <div class="warning">
                    <h4>${issue.title}</h4>
                    <p>${issue.description}</p>
                    <p><strong>Impact:</strong> ${issue.impact}%</p>
                    ${issue.element ? `<p><strong>Element:</strong> ${issue.element}</p>` : ''}
                </div>`;
            });
        }

        if (infoIssues.length > 0) {
            html += '<h3>Information Issues (Consider for Improvement)</h3>';
            infoIssues.forEach(issue => {
                html += `
                <div class="info">
                    <h4>${issue.title}</h4>
                    <p>${issue.description}</p>
                    <p><strong>Impact:</strong> ${issue.impact}%</p>
                    ${issue.element ? `<p><strong>Element:</strong> ${issue.element}</p>` : ''}
                </div>`;
            });
        }

        return html;
    }

    /**
     * Get score color based on value
     */
    getScoreColor(score) {
        if (score >= 80) return '#10B981'; // Green
        if (score >= 60) return '#F59E0B'; // Orange
        return '#EF4444'; // Red
    }

    /**
     * Get status text based on score
     */
    getStatusText(score) {
        if (score >= 80) return 'Excellent';
        if (score >= 60) return 'Good';
        if (score >= 40) return 'Needs Work';
        return 'Critical';
    }

    /**
     * Get comprehensive print styles
     */
    getPrintStyles() {
        return `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            font-size: 12pt;
            line-height: 1.4;
            color: #1f2937;
            background: white;
        }

        @page {
            size: A4;
            margin: 0.75in;
            @top-center {
                content: "SEO Analysis Report";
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
            font-size: 24pt;
            margin-bottom: 12pt;
            border-bottom: 2pt solid #3b82f6;
            padding-bottom: 6pt;
            color: #1f2937;
        }

        h2 {
            font-size: 18pt;
            margin-top: 18pt;
            margin-bottom: 9pt;
            color: #3b82f6;
        }

        h3 {
            font-size: 14pt;
            margin-top: 12pt;
            margin-bottom: 6pt;
            color: #374151;
        }

        h4 {
            font-size: 12pt;
            margin-bottom: 6pt;
            color: #1f2937;
        }

        p {
            margin-bottom: 6pt;
            text-align: justify;
        }

        ul, ol {
            margin-bottom: 12pt;
            padding-left: 18pt;
        }

        li {
            margin-bottom: 3pt;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 12pt;
            page-break-inside: avoid;
            break-inside: avoid;
        }

        th, td {
            border: 1pt solid #d1d5db;
            padding: 6pt;
            text-align: left;
            font-size: 10pt;
        }

        th {
            background-color: #f3f4f6;
            font-weight: bold;
            color: #1f2937;
        }

        .score-display {
            font-size: 24pt;
            font-weight: bold;
            color: #3b82f6;
            text-align: center;
            margin: 12pt 0;
        }

        .score-circle {
            display: inline-block;
            width: 60pt;
            height: 60pt;
            border-radius: 50%;
            color: white;
            text-align: center;
            line-height: 60pt;
            font-size: 18pt;
            font-weight: bold;
            margin: 6pt;
        }

        .critical {
            border-left: 3pt solid #ef4444;
            background-color: #fef2f2;
            padding: 6pt;
            margin-bottom: 6pt;
        }

        .warning {
            border-left: 3pt solid #f59e0b;
            background-color: #fffbeb;
            padding: 6pt;
            margin-bottom: 6pt;
        }

        .info {
            border-left: 3pt solid #3b82f6;
            background-color: #eff6ff;
            padding: 6pt;
            margin-bottom: 6pt;
        }

        .executive-summary {
            background-color: #f0f9ff;
            border: 2pt solid #3b82f6;
            padding: 12pt;
            margin-bottom: 18pt;
            page-break-inside: avoid;
            break-inside: avoid;
        }

        code, pre {
            font-family: 'Courier New', monospace;
            background-color: #f3f4f6;
            padding: 3pt;
            border: 1pt solid #d1d5db;
            page-break-inside: avoid;
            break-inside: avoid;
        }

        a {
            color: #3b82f6;
            text-decoration: underline;
        }

        button, .btn, .button {
            display: none;
        }
        `;
    }

    /**
     * Wait for content to load
     */
    async waitForContent(window) {
        return new Promise((resolve) => {
            window.onload = () => {
                setTimeout(resolve, 1000); // Wait 1 second for content to render
            };
        });
    }
}

// Make it available globally
window.SEOReportPDFGenerator = SEOReportPDFGenerator;

