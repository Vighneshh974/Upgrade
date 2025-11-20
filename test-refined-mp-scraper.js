const RefinedMPScraper = require('./src/scraper/refined-mp-scraper.js');

async function testRefinedMPScraper() {
    console.log('🚀 Starting refined MP data scraping test...\n');
    
    const scraper = new RefinedMPScraper({
        dryRun: false
    });
    
    try {
        const results = await scraper.scrapeComprehensiveMPData();
        
        console.log('\n📊 REFINED MP SCRAPING RESULTS:');
        console.log('==================================');
        console.log(`Refined MP Data: ${results.refinedMPData.length}`);
        console.log(`Alternative MP Data: ${results.alternativeMPData.length}`);
        console.log(`Total Combined MPs: ${results.combinedMPData.length}`);
        console.log(`Errors Encountered: ${results.errors.length}`);
        
        if (results.errors.length > 0) {
            console.log('\n❌ ERRORS:');
            results.errors.forEach((error, index) => {
                console.log(`${index + 1}. ${error}`);
            });
        }
        
        if (results.refinedMPData.length > 0) {
            console.log('\n🏛️ SAMPLE REFINED MP DATA:');
            results.refinedMPData.slice(0, 10).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name}`);
                if (mp.constituency) console.log(`   Constituency: ${mp.constituency}`);
                if (mp.party) console.log(`   Party: ${mp.party}`);
                if (mp.house) console.log(`   House: ${mp.house}`);
                console.log(`   Source: ${mp.source}`);
            });
        }
        
        if (results.alternativeMPData.length > 0) {
            console.log('\n🔗 SAMPLE ALTERNATIVE MP DATA:');
            results.alternativeMPData.slice(0, 5).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name}`);
                if (mp.profileUrl) console.log(`   Profile: ${mp.profileUrl}`);
                console.log(`   Source: ${mp.source}`);
            });
        }
        
        if (results.combinedMPData.length > 0) {
            console.log('\n👥 TOP COMBINED MP DATA:');
            results.combinedMPData.slice(0, 10).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name}`);
                if (mp.constituency) console.log(`   Constituency: ${mp.constituency}`);
                if (mp.party) console.log(`   Party: ${mp.party}`);
                if (mp.house) console.log(`   House: ${mp.house}`);
                console.log(`   Source: ${mp.source}`);
            });
        }
        
        console.log('\n✅ Refined MP scraping test completed successfully!');
        
        // Save results to file for further analysis
        const fs = require('fs');
        const resultsFile = 'refined-mp-scraping-results.json';
        fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
        console.log(`\n💾 Results saved to ${resultsFile}`);
        
        // Also create a CSV file for easy viewing
        if (results.combinedMPData.length > 0) {
            const csvContent = results.combinedMPData.map(mp => 
                `"${mp.name}","${mp.constituency || ''}","${mp.party || ''}","${mp.house || ''}","${mp.source}"`
            ).join('\n');
            
            const csvHeader = '"Name","Constituency","Party","House","Source"\n';
            const csvFile = 'mp-data.csv';
            fs.writeFileSync(csvFile, csvHeader + csvContent);
            console.log(`💾 CSV data saved to ${csvFile}`);
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error(error.stack);
    }
}

// Run the test
testRefinedMPScraper();