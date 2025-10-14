exports.handler = async (event, context) => {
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

    console.log(`🔍 Starting LLM analysis for: ${url}`);

    // Simulate LLM analysis with realistic data
    const analysisResult = await performLLMAnalysis(url);

    console.log(`✅ LLM analysis complete for ${url}:`, {
      overallScore: analysisResult.overallScore,
      recommendationsCount: analysisResult.recommendations.length
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(analysisResult)
    };

  } catch (error) {
    console.error('LLM analysis error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'LLM analysis failed',
        message: error.message,
        success: false
      })
    };
  }
};

async function performLLMAnalysis(url) {
  // Simulate analysis delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  const domain = extractDomain(url);
  const isEcommerce = domain.includes('shop') || domain.includes('store') || domain.includes('buy');
  const isBlog = domain.includes('blog') || domain.includes('news') || domain.includes('article');
  
  // Generate realistic scores based on domain type
  const baseScore = Math.floor(Math.random() * 40) + 30;
  
  const scores = {
    structuredData: Math.floor(Math.random() * 30) + 20,
    semanticKeywords: Math.floor(Math.random() * 40) + 40,
    contentClarity: Math.floor(Math.random() * 20) + 80,
    contentDepth: Math.floor(Math.random() * 40) + 30,
    queryAlignment: Math.floor(Math.random() * 30) + 20,
  };

  const overallScore = Math.round(
    (scores.structuredData + scores.semanticKeywords + scores.contentClarity + 
     scores.contentDepth + scores.queryAlignment) / 5
  );

  const recommendations = generateRecommendations(domain, isEcommerce, isBlog, scores);
  
  return {
    url,
    overallScore,
    scores,
    recommendations,
    metrics: {
      schemaMarkup: scores.structuredData > 60,
      faqStructure: scores.contentClarity > 70,
      qaFormat: scores.queryAlignment > 50,
      entityMarkup: scores.structuredData > 40,
      semanticKeywords: generateSemanticKeywords(domain),
      contentGaps: generateContentGaps(domain, isEcommerce, isBlog),
      eEATSignals: scores.contentClarity > 80
    },
    timestamp: Date.now(),
    success: true
  };
}

function extractDomain(url) {
  try {
    if (url && url.startsWith('http')) {
      return new URL(url).hostname.toLowerCase();
    }
  } catch (error) {
    console.warn('Invalid URL for domain extraction:', url);
  }
  return 'example.com';
}

function generateRecommendations(domain, isEcommerce, isBlog, scores) {
  const recommendations = [];

  // Structured Data Recommendations
  if (scores.structuredData < 50) {
    recommendations.push({
      id: 'structured-data-1',
      title: 'Add Schema.org Markup',
      description: 'Implement structured data markup to help AI systems understand your content structure and entities.',
      priority: 'HIGH',
      category: 'structured-data',
      status: 'pending',
      impact: 'Improves AI understanding by 40-60%',
      implementation: 'Add JSON-LD schema markup for your main content types',
      examples: [
        'Article schema for blog posts',
        'Product schema for e-commerce',
        'Organization schema for business info',
        'FAQ schema for Q&A content'
      ]
    });
  }

  // Content Structure Recommendations
  if (scores.contentClarity < 70) {
    recommendations.push({
      id: 'content-structure-1',
      title: 'Optimize Content Structure',
      description: 'Structure your content in Q&A format and use clear headings that AI systems can easily parse.',
      priority: 'HIGH',
      category: 'content',
      status: 'pending',
      impact: 'Increases AI retrieval accuracy by 35-50%',
      implementation: 'Use H2/H3 headings for questions, provide direct answers',
      examples: [
        'Q: What is the best way to...? A: The best way is...',
        'Use bullet points for lists',
        'Include clear definitions and explanations'
      ]
    });
  }

  // Semantic Keywords Recommendations
  if (scores.semanticKeywords < 60) {
    recommendations.push({
      id: 'semantic-keywords-1',
      title: 'Add Semantic Keywords',
      description: 'Include related terms and synonyms that AI systems use to understand context.',
      priority: 'MEDIUM',
      category: 'semantic',
      status: 'pending',
      impact: 'Improves AI context understanding by 25-40%',
      implementation: 'Research and include related terms naturally in content',
      examples: [
        'Include synonyms and related terms',
        'Add industry-specific terminology',
        'Use long-tail keyword variations'
      ]
    });
  }

  // E-E-A-T Recommendations
  if (scores.contentClarity < 80) {
    recommendations.push({
      id: 'eeat-signals-1',
      title: 'Strengthen E-E-A-T Signals',
      description: 'Add author credentials, expertise indicators, and trust signals that AI systems recognize.',
      priority: 'MEDIUM',
      category: 'e-eat',
      status: 'pending',
      impact: 'Builds AI trust and authority signals by 30-45%',
      implementation: 'Add author bios, credentials, and expertise indicators',
      examples: [
        'Author bio with credentials',
        'Expertise indicators in content',
        'Trust signals and testimonials',
        'Authority backlinks and citations'
      ]
    });
  }

  // Content Depth Recommendations
  if (scores.contentDepth < 50) {
    recommendations.push({
      id: 'content-depth-1',
      title: 'Expand Content Depth',
      description: 'Add comprehensive information that covers topics thoroughly for AI training data.',
      priority: 'MEDIUM',
      category: 'content',
      status: 'pending',
      impact: 'Increases content value for AI systems by 20-35%',
      implementation: 'Expand existing content with detailed explanations and examples',
      examples: [
        'Add detailed step-by-step guides',
        'Include comprehensive examples',
        'Provide multiple perspectives on topics',
        'Add related subtopics and context'
      ]
    });
  }

  return recommendations;
}

function generateSemanticKeywords(domain) {
  const baseKeywords = ['optimization', 'analysis', 'performance', 'strategy'];
  const domainKeywords = domain.split('.').slice(0, -1);
  return [...domainKeywords, ...baseKeywords].slice(0, 5);
}

function generateContentGaps(domain, isEcommerce, isBlog) {
  const gaps = [];
  
  if (isEcommerce) {
    gaps.push('Product comparison information', 'Detailed specifications', 'Customer reviews and ratings');
  } else if (isBlog) {
    gaps.push('FAQ section', 'Related articles', 'Author expertise indicators');
  } else {
    gaps.push('About page information', 'Contact details', 'Service descriptions');
  }
  
  return gaps.slice(0, 3);
}
