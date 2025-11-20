const ComprehensiveGovernmentScraper = require('./src/scraper/comprehensive-government-scraper.js');

async function testComprehensiveScraper() {
    console.log('🚀 Starting comprehensive government data scraping test...\n');
    
    const scraper = new ComprehensiveGovernmentScraper({
        headless: false, // Show browser for debugging
        maxPages: 5,
        dryRun: false
    });
    
    try {
        const results = await scraper.comprehensiveGovernmentScrape();
        
        console.log('\n📊 COMPREHENSIVE SCRAPING RESULTS:');
        console.log('=====================================');
        console.log(`Browser Initialized: ${results.browserInitialized}`);
        console.log(`Lok Sabha Members: ${results.loksabhaMembers.length}`);
        console.log(`Rajya Sabha Members: ${results.rajyasabhaMembers.length}`);
        console.log(`MyGov Entries: ${results.myGovData.length}`);
        console.log(`Alternative Sources Explored: ${results.alternativeSources.length}`);
        console.log(`NDAP Fallback Points: ${results.ndapFallback.length}`);
        console.log(`Total Combined Politicians: ${results.combinedPoliticians.length}`);
        console.log(`Errors Encountered: ${results.errors.length}`);
        
        if (results.errors.length > 0) {
            console.log('\n❌ ERRORS:');
            results.errors.forEach((error, index) => {
                console.log(`${index + 1}. ${error}`);
            });
        }
        
        if (results.loksabhaMembers.length > 0) {
            console.log('\n🏛️ SAMPLE LOK SABHA MEMBERS:');
            results.loksabhaMembers.slice(0, 3).forEach((member, index) => {
                console.log(`${index + 1}. ${member.name} - ${member.constituency} (${member.state}) - ${member.party}`);
            });
        }
        
        if (results.rajyasabhaMembers.length > 0) {
            console.log('\n🏛️ SAMPLE RAJYA SABHA MEMBERS:');
            results.rajyasabhaMembers.slice(0, 3).forEach((member, index) => {
                console.log(`${index + 1}. ${member.name} - ${member.state} - ${member.party}`);
            });
        }
        
        if (results.combinedPoliticians.length > 0) {
            console.log('\n👥 TOP POLITICIANS COMBINED:');
            results.combinedPoliticians.slice(0, 5).forEach((politician, index) => {
                console.log(`${index + 1}. ${politician.name} - ${politician.house} - ${politician.party}`);
            });
        }
        
        if (results.ndapFallback.length > 0) {
            console.log('\n📁 NDAP DATA ACCESS POINTS:');
            results.ndapFallback.slice(0, 5).forEach((point, index) => {
                console.log(`${index + 1}. ${point.text} - ${point.href}`);
            });
        }
        
        console.log('\n✅ Comprehensive scraping test completed successfully!');
        
        // Save results to file for further analysis
        const fs = require('fs');
        const resultsFile = 'comprehensive-scraping-results.json';
        fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
        console.log(`\n💾 Results saved to ${resultsFile}`);
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error(error.stack);
    }
}

// Run the test
testComprehensiveScraper();