const PRSIndiaScraper = require('./src/scraper/prs-india-scraper.js');

async function testPRSIndiaScraper() {
    console.log('🚀 Starting PRS India MP data scraping test...\n');
    
    const scraper = new PRSIndiaScraper({
        headless: false, // Show browser for debugging
        maxPages: 5,
        dryRun: false
    });
    
    try {
        const results = await scraper.scrapeAllMPData();
        
        console.log('\n📊 PRS INDIA SCRAPING RESULTS:');
        console.log('=====================================');
        console.log(`Browser Initialized: ${results.browserInitialized}`);
        console.log(`MP Track Data: ${results.mpTrackData.length}`);
        console.log(`Bills Found: ${results.parliamentData.bills.length}`);
        console.log(`Debates Found: ${results.parliamentData.debates.length}`);
        console.log(`Detailed Profiles: ${results.detailedProfiles.length}`);
        console.log(`Total Combined MPs: ${results.combinedMPData.length}`);
        console.log(`Errors Encountered: ${results.errors.length}`);
        
        if (results.errors.length > 0) {
            console.log('\n❌ ERRORS:');
            results.errors.forEach((error, index) => {
                console.log(`${index + 1}. ${error}`);
            });
        }
        
        if (results.mpTrackData.length > 0) {
            console.log('\n🏛️ SAMPLE MP TRACK DATA:');
            results.mpTrackData.slice(0, 5).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name} - ${mp.constituency} - ${mp.party}`);
                if (mp.attendance) console.log(`   Attendance: ${mp.attendance}`);
                if (mp.questions) console.log(`   Questions: ${mp.questions}`);
            });
        }
        
        if (results.parliamentData.bills.length > 0) {
            console.log('\n📋 SAMPLE BILLS:');
            results.parliamentData.bills.slice(0, 3).forEach((bill, index) => {
                console.log(`${index + 1}. ${bill.title}`);
                console.log(`   Status: ${bill.status}`);
                console.log(`   Introduced by: ${bill.introducedBy}`);
            });
        }
        
        if (results.detailedProfiles.length > 0) {
            console.log('\n👤 SAMPLE DETAILED PROFILES:');
            results.detailedProfiles.slice(0, 3).forEach((profile, index) => {
                console.log(`${index + 1}. ${profile.name}`);
                console.log(`   Constituency: ${profile.constituency}`);
                console.log(`   Party: ${profile.party}`);
                if (profile.attendance) console.log(`   Attendance: ${profile.attendance}`);
                if (profile.questions) console.log(`   Questions: ${profile.questions}`);
                if (profile.debates) console.log(`   Debates: ${profile.debates}`);
            });
        }
        
        if (results.combinedMPData.length > 0) {
            console.log('\n👥 TOP COMBINED MP DATA:');
            results.combinedMPData.slice(0, 5).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name} - ${mp.constituency} (${mp.party})`);
                console.log(`   Source: ${mp.source}`);
                if (mp.profileUrl) console.log(`   Profile: ${mp.profileUrl}`);
            });
        }
        
        console.log('\n✅ PRS India scraping test completed successfully!');
        
        // Save results to file for further analysis
        const fs = require('fs');
        const resultsFile = 'prs-india-scraping-results.json';
        fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
        console.log(`\n💾 Results saved to ${resultsFile}`);
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error(error.stack);
    }
}

// Run the test
testPRSIndiaScraper();