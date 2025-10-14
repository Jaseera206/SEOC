// Test script for Netlify function locally
import fetch from 'node-fetch';

async function testNetlifyFunction() {
  console.log('🧪 Testing Netlify function locally...\n');

  try {
    // Test the function endpoint
    const response = await fetch('http://localhost:8888/.netlify/functions/analyze-website', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url: 'https://example.com' })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    
    console.log('✅ Function test successful!');
    console.log('📊 Results:');
    console.log(`   URL: ${result.url}`);
    console.log(`   Overall Score: ${result.overallScore}/100`);
    console.log(`   Performance: ${result.scores.performance}/100`);
    console.log(`   SEO: ${result.scores.seo}/100`);
    console.log(`   Accessibility: ${result.scores.accessibility}/100`);
    console.log(`   Best Practices: ${result.scores.bestPractices}/100`);
    console.log(`   Issues Found: ${result.issues.length}`);
    console.log(`   Success: ${result.success}`);

    if (result.issues.length > 0) {
      console.log('\n🔍 Sample Issues:');
      result.issues.slice(0, 3).forEach((issue, index) => {
        console.log(`   ${index + 1}. ${issue.title} (${issue.severity})`);
        console.log(`      Score: ${issue.score}/100`);
        console.log(`      Category: ${issue.category}`);
      });
    }

  } catch (error) {
    console.error('❌ Function test failed:', error.message);
    console.log('\n💡 Make sure to run: netlify dev');
  }
}

// Run the test
testNetlifyFunction();
