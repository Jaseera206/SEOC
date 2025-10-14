// Test utility for Website Analyze SEO API
import { websiteAnalyzeSeoApiService } from '../services/websiteAnalyzeSeoApiService';

export async function testWebsiteAnalyzeApi(url: string) {
  console.log('🧪 Testing Website Analyze SEO API...');
  console.log(`📍 SEO Endpoint: GET /aiseo.php?url=${url}`);
  console.log(`📍 Domain Endpoint: GET /domain.php?website=${url}`);
  console.log(`🔑 API Key: ${import.meta.env.VITE_WEBSITE_ANALYZE_API_KEY?.substring(0, 10)}...`);
  console.log(`⏱️  Rate Limiting: 2 second delay between requests`);
  
  try {
    console.log(`🔍 Testing analysis for: ${url}`);
    const result = await websiteAnalyzeSeoApiService.analyzeWebsite(url);
    
    console.log('✅ Website Analyze SEO API Test Successful!');
    console.log('📊 Results:', {
      apiSource: result.apiSource,
      overallScore: result.metrics.overallScore,
      totalIssues: result.issues.length,
      recommendations: result.recommendations.length,
      domainData: result.domainData ? 'Available' : 'Not Available'
    });
    
    if (result.domainData) {
      console.log('🌐 Domain Data:', {
        domain: result.domainData.domain,
        age: result.domainData.age,
        registrar: result.domainData.registrar,
        authority: result.domainData.backlinks.authority,
        technologies: result.domainData.technologies.length,
        subdomains: result.domainData.subdomains.length
      });
    }
    
    return result;
  } catch (error) {
    console.error('❌ Website Analyze SEO API Test Failed:', error);
    throw error;
  }
}

// Configuration test
export function testWebsiteAnalyzeConfig() {
  console.log('🔧 Website Analyze SEO API Configuration Test:');
  console.log('   📡 API Base: https://website-analyze-and-seo-audit-pro.p.rapidapi.com');
  console.log('   🔗 SEO Endpoint: /aiseo.php');
  console.log('   🔗 Domain Endpoint: /domain.php');
  console.log('   📋 Method: GET');
  console.log('   🔑 API Key Configured:', websiteAnalyzeSeoApiService.isConfigured());
  console.log('   ⏱️  Rate Limit Delay: 2000ms');
  
  if (!websiteAnalyzeSeoApiService.isConfigured()) {
    console.log('   ⚠️  API not configured - will use mock data');
    console.log('   📝 Make sure VITE_WEBSITE_ANALYZE_API_KEY is set in .env file');
  }
  
  return websiteAnalyzeSeoApiService.isConfigured();
}

// Example usage:
// testWebsiteAnalyzeConfig();
// testWebsiteAnalyzeApi('https://example.com');
