exports.handler = async (event, context) => {
  // Handle CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { url } = JSON.parse(event.body);
    
    if (!url) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'URL is required' })
      };
    }

    console.log(`🔍 Starting analysis for: ${url}`);

    // For now, return a mock response to test the function
    // This will be replaced with real Lighthouse analysis later
    const mockScores = {
      performance: Math.floor(Math.random() * 40) + 60, // 60-100
      seo: Math.floor(Math.random() * 30) + 70, // 70-100
      accessibility: Math.floor(Math.random() * 35) + 65, // 65-100
      bestPractices: Math.floor(Math.random() * 25) + 75 // 75-100
    };

    const mockIssues = [
      {
        id: 'mock-1',
        title: 'Optimize images for better performance',
        description: 'Consider compressing images to improve loading speed',
        score: 75,
        category: 'performance',
        severity: 'warning',
        element: 'img',
        originalCode: '<img src="large-image.jpg" alt="Image">'
      },
      {
        id: 'mock-2',
        title: 'Add meta description',
        description: 'Meta descriptions help with SEO and search result snippets',
        score: 0,
        category: 'seo',
        severity: 'critical',
        element: 'head',
        originalCode: '<head></head>'
      }
    ];

    const overallScore = Math.round((mockScores.performance + mockScores.seo + mockScores.accessibility + mockScores.bestPractices) / 4);

    console.log(`✅ Mock analysis complete for ${url}:`, {
      overallScore,
      performance: mockScores.performance,
      seo: mockScores.seo,
      accessibility: mockScores.accessibility,
      bestPractices: mockScores.bestPractices,
      issuesCount: mockIssues.length
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        url,
        overallScore,
        scores: mockScores,
        issues: mockIssues,
        timestamp: Date.now(),
        success: true,
        message: 'Mock analysis - Lighthouse integration coming soon'
      })
    };

  } catch (error) {
    console.error('Analysis error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Analysis failed', 
        message: error.message,
        success: false
      })
    };
  }
};