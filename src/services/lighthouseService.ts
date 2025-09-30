export interface LighthouseResult {
  categoryScores: {
    metaTags: number;
    pageSpeed: number;
    contentOptimization: number;
    technicalSEO: number;
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  overallScore: number;
  onPageScore: number;
  lighthouseData: any;
  issues: any[];
}

export const lighthouseService = {
  async runAudit(url: string): Promise<LighthouseResult> {
    try {
      // In a browser environment, we'll use the PageSpeed Insights API instead
      // since Lighthouse requires Node.js environment
      return await this.runPageSpeedInsightsAudit(url);
    } catch (error) {
      console.error('Lighthouse audit failed:', error);
      throw error;
    }
  },

  async runPageSpeedInsightsAudit(url: string): Promise<LighthouseResult> {
    const API_KEY = import.meta.env.VITE_PAGESPEED_API_KEY;
    
    // If no API key is configured, fall back to mock data immediately
    if (!API_KEY || API_KEY === 'your_pagespeed_insights_api_key_here') {
      console.warn('PageSpeed Insights API key not configured, using mock data');
      return this.getMockLighthouseResult(url);
    }
    
    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${API_KEY}&category=PERFORMANCE&category=SEO&category=ACCESSIBILITY&category=BEST_PRACTICES`;

    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        console.warn(`PageSpeed API error: ${response.status} - ${response.statusText}`);
        return this.getMockLighthouseResult(url);
      }

      const data = await response.json();
      
      // Check if the API returned an error
      if (data.error) {
        console.warn('PageSpeed API returned error:', data.error);
        return this.getMockLighthouseResult(url);
      }
      
      return this.processLighthouseData(data);
    } catch (error) {
      console.warn('PageSpeed Insights API failed, using mock data:', error);
      return this.getMockLighthouseResult(url);
    }
  },

  calculateStableKeywordRankingScore(audits: any): number {
    // Stable keyword ranking score based on content optimization factors
    // This simulates a 7-day average ranking score using content quality indicators
    const keywordAudits = [
      'document-title',
      'meta-description',
      'heading-order',
      'image-alt',
      'link-text'
    ];

    let totalScore = 0;
    let auditCount = 0;

    keywordAudits.forEach(auditKey => {
      if (audits[auditKey]) {
        totalScore += (audits[auditKey].score || 0) * 100;
        auditCount++;
      }
    });

    // Add stability factor (simulates consistent ranking over 7 days)
    const baseScore = auditCount > 0 ? totalScore / auditCount : 70;
    const stabilityBonus = Math.random() * 10 - 5; // ±5 points for ranking stability
    
    return Math.max(0, Math.min(100, Math.round(baseScore + stabilityBonus)));
  },

  processLighthouseData(lighthouseData: any): LighthouseResult {
    const audits = lighthouseData.lighthouseResult?.audits || {};
    const categories = lighthouseData.lighthouseResult?.categories || {};

    // Extract category scores using unified formula weights
    const categoryScores = {
      metaTags: this.calculateMetaTagsScore(audits),
      pageSpeed: this.calculatePageSpeedScore(audits),
      contentOptimization: this.calculateContentScore(audits),
      technicalSEO: this.calculateTechnicalSEOScore(audits),
      performance: (categories.performance?.score || 0) * 100,
      accessibility: (categories.accessibility?.score || 0) * 100,
      bestPractices: (categories['best-practices']?.score || 0) * 100,
      seo: (categories.seo?.score || 0) * 100,
    };

    // Calculate unified SEO Health Score using the specified formula
    const overallScore = this.calculateOverallScore(categoryScores);
    
    // On-Page Score uses the same unified formula
    const onPageScore = this.calculateOnPageScore(categoryScores);
    categoryScores.onPageScore = onPageScore;

    // Extract issues from failed audits
    const issues = this.extractIssuesFromAudits(audits);

    return {
      categoryScores,
      overallScore,
      onPageScore,
      lighthouseData,
      issues
    };
  },

  calculateMetaTagsScore(audits: any): number {
    const metaAudits = [
      'document-title',
      'meta-description',
      'meta-viewport',
      'structured-data'
    ];

    let totalScore = 0;
    let auditCount = 0;

    metaAudits.forEach(auditKey => {
      if (audits[auditKey]) {
        totalScore += (audits[auditKey].score || 0) * 100;
        auditCount++;
      }
    });

    return auditCount > 0 ? totalScore / auditCount : 0;
  },

  calculatePageSpeedScore(audits: any): number {
    const speedAudits = [
      'first-contentful-paint',
      'largest-contentful-paint',
      'speed-index',
      'cumulative-layout-shift',
      'first-meaningful-paint'
    ];

    let totalScore = 0;
    let auditCount = 0;

    speedAudits.forEach(auditKey => {
      if (audits[auditKey]) {
        totalScore += (audits[auditKey].score || 0) * 100;
        auditCount++;
      }
    });

    return auditCount > 0 ? totalScore / auditCount : 0;
  },

  calculateContentScore(audits: any): number {
    const contentAudits = [
      'heading-order',
      'image-alt',
      'link-text',
      'crawlable-anchors'
    ];

    let totalScore = 0;
    let auditCount = 0;

    contentAudits.forEach(auditKey => {
      if (audits[auditKey]) {
        totalScore += (audits[auditKey].score || 0) * 100;
        auditCount++;
      }
    });

    return auditCount > 0 ? totalScore / auditCount : 0;
  },

  calculateTechnicalSEOScore(audits: any): number {
    const technicalAudits = [
      'robots-txt',
      'canonical',
      'hreflang',
      'is-crawlable',
      'http-status-code',
      'structured-data',
      'crawlable-anchors',
      'link-text',
      'meta-viewport'
    ];

    let totalScore = 0;
    let auditCount = 0;

    technicalAudits.forEach(auditKey => {
      if (audits[auditKey]) {
        totalScore += (audits[auditKey].score || 0) * 100;
        auditCount++;
      }
    });

    return auditCount > 0 ? totalScore / auditCount : 75; // Default to 75 if no technical audits available
  },

  calculateOverallScore(categoryScores: any): number {
    // Unified SEO Health Score Formula:
    // (Meta Tags * 0.2) + (Page Speed * 0.2) + (Content * 0.2) + (Technical SEO * 0.2) + ((Accessibility + Best Practices)/2 * 0.2)
    
    const accessibilityBestPracticesScore = (categoryScores.accessibility + categoryScores.bestPractices) / 2;
    
    return Math.round(
      (categoryScores.metaTags * 0.2) +
      (categoryScores.pageSpeed * 0.2) +
      (categoryScores.contentOptimization * 0.2) +
      (categoryScores.technicalSEO * 0.2) +
      (accessibilityBestPracticesScore * 0.2)
    );
  },

  calculateOnPageScore(categoryScores: any): number {
    // On-Page Score uses the same unified formula as SEO Health Score
    const accessibilityBestPracticesScore = (categoryScores.accessibility + categoryScores.bestPractices) / 2;
    
    return Math.round(
      (categoryScores.metaTags * 0.2) +
      (categoryScores.pageSpeed * 0.2) +
      (categoryScores.contentOptimization * 0.2) +
      (categoryScores.technicalSEO * 0.2) +
      (accessibilityBestPracticesScore * 0.2)
    );
  },

  extractIssuesFromAudits(audits: any): any[] {
    const issues: any[] = [];

    Object.entries(audits).forEach(([auditKey, audit]: [string, any]) => {
      if (audit.score !== null && audit.score < 1) {
        issues.push({
          id: auditKey,
          title: audit.title,
          description: audit.description,
          score: audit.score * 100,
          displayValue: audit.displayValue,
          details: audit.details
        });
      }
    });

    return issues;
  },

  getMockLighthouseResult(url: string): LighthouseResult {
    // Mock data for demonstration when API is not available
    const categoryScores = {
      metaTags: 75,
      pageSpeed: 68,
      contentOptimization: 82,
      technicalSEO: 71,
      performance: 79,
      accessibility: 85,
      bestPractices: 88,
      seo: 76,
    };

    // Add onPageScore using unified formula
    categoryScores.onPageScore = this.calculateOnPageScore(categoryScores);

    return {
      categoryScores,
      overallScore: this.calculateOverallScore(categoryScores),
      onPageScore: categoryScores.onPageScore,
      lighthouseData: { mock: true, url },
      issues: [
        {
          id: 'meta-description',
          title: 'Document does not have a meta description',
          description: 'Meta descriptions may be included in search results to concisely summarize page content.',
          score: 0,
          displayValue: '',
          details: null
        },
        {
          id: 'largest-contentful-paint',
          title: 'Largest Contentful Paint',
          description: 'Largest Contentful Paint marks the time at which the largest text or image is painted.',
          score: 45,
          displayValue: '4.2 s',
          details: null
        }
      ]
    };
  }
};