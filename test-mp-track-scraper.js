const MPTrackScraper = require('./src/scraper/mp-track-scraper.js');

async function testMPTrackScraper() {
    console.log('🚀 Starting MP Track data scraping test...\n');
    
    const scraper = new MPTrackScraper({
        dryRun: false
    });
    
    try {
        const results = await scraper.scrapeComprehensiveMPData();
        
        console.log('\n📊 MP TRACK SCRAPING RESULTS:');
        console.log('===============================');
        console.log(`MP Track Records: ${results.mpTrackData.length}`);
        console.log(`MP Profile Links: ${results.mpLinks.length}`);
        console.log(`Detailed Profiles: ${results.detailedProfiles.length}`);
        console.log(`Attendance Records: ${results.attendanceData.length}`);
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
                console.log(`${index + 1}. ${mp.name}`);
                if (mp.constituency) console.log(`   Constituency: ${mp.constituency}`);
                if (mp.party) console.log(`   Party: ${mp.party}`);
                if (mp.attendance) console.log(`   Attendance: ${mp.attendance}`);
                if (mp.questions) console.log(`   Questions: ${mp.questions}`);
                console.log(`   Source: ${mp.source}`);
            });
        }
        
        if (results.mpLinks.length > 0) {
            console.log('\n🔗 SAMPLE MP PROFILE LINKS:');
            results.mpLinks.slice(0, 5).forEach((link, index) => {
                console.log(`${index + 1}. ${link.text} - ${link.href}`);
            });
        }
        
        if (results.detailedProfiles.length > 0) {
            console.log('\n👤 SAMPLE DETAILED PROFILES:');
            results.detailedProfiles.slice(0, 3).forEach((profile, index) => {
                console.log(`${index + 1}. ${profile.name}`);
                if (profile.constituency) console.log(`   Constituency: ${profile.constituency}`);
                if (profile.party) console.log(`   Party: ${profile.party}`);
                if (profile.attendance) console.log(`   Attendance: ${profile.attendance}`);
                if (profile.questions) console.log(`   Questions: ${profile.questions}`);
                if (profile.debates) console.log(`   Debates: ${profile.debates}`);
                if (profile.bills) console.log(`   Bills: ${profile.bills}`);
                if (profile.committees) console.log(`   Committees: ${profile.committees}`);
                if (profile.imageUrl) console.log(`   Image: ${profile.imageUrl}`);
            });
        }
        
        if (results.attendanceData.length > 0) {
            console.log('\n📊 SAMPLE ATTENDANCE DATA:');
            results.attendanceData.slice(0, 5).forEach((record, index) => {
                console.log(`${index + 1}. ${record.name}`);
                console.log(`   Attendance: ${record.attendance}`);
                if (record.sessions) console.log(`   Sessions: ${record.sessions}`);
                console.log(`   Source: ${record.source}`);
            });
        }
        
        if (results.combinedMPData.length > 0) {
            console.log('\n👥 TOP COMBINED MP DATA:');
            results.combinedMPData.slice(0, 5).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name}`);
                if (mp.constituency) console.log(`   Constituency: ${mp.constituency}`);
                if (mp.party) console.log(`   Party: ${mp.party}`);
                if (mp.source) console.log(`   Source: ${mp.source}`);
            });
        }
        
        console.log('\n✅ MP Track scraping test completed successfully!');
        
        // Save results to file for further analysis
        const fs = require('fs');
        const resultsFile = 'mp-track-scraping-results.json';
        fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
        console.log(`\n💾 Results saved to ${resultsFile}`);
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error(error.stack);
    }
}

// Run the test
testMPTrackScraper();