const RobustGovernmentDataScraper = require('./src/scraper/robust-government-scraper.js');

async function testRobustScraper() {
    console.log('🚀 Starting robust government data scraping test...\n');
    
    const scraper = new RobustGovernmentDataScraper({
        dryRun: false
    });
    
    try {
        const results = await scraper.scrapeRobustGovernmentData();
        
        console.log('\n📊 ROBUST GOVERNMENT DATA SCRAPING RESULTS:');
        console.log('==============================================');
        console.log(`Data.gov.in Sectors: ${results.dataGovResults.sectors.length}`);
        console.log(`Data.gov.in Datasets: ${results.dataGovResults.datasets.length}`);
        console.log(`PRS India Parliament Links: ${results.prsIndiaResults.parliamentLinks.length}`);
        console.log(`PRS India MP Links: ${results.prsIndiaResults.mpLinks.length}`);
        console.log(`NDAP Datasets: ${results.ndapResults?.datasets?.length || 0}`);
        console.log(`NDAP Categories: ${results.ndapResults?.categories?.length || 0}`);
        console.log(`MP Track Data: ${results.mpTrackData?.length || 0}`);
        console.log(`Total Combined Politicians: ${results.combinedPoliticianData.length}`);
        console.log(`Errors Encountered: ${results.errors.length}`);
        
        if (results.errors.length > 0) {
            console.log('\n❌ ERRORS:');
            results.errors.forEach((error, index) => {
                console.log(`${index + 1}. ${error}`);
            });
        }
        
        if (results.dataGovResults.sectors.length > 0) {
            console.log('\n📊 SAMPLE DATA.GOV.IN SECTORS:');
            results.dataGovResults.sectors.slice(0, 5).forEach((sector, index) => {
                console.log(`${index + 1}. ${sector.text} - ${sector.href}`);
            });
        }
        
        if (results.prsIndiaResults.parliamentLinks.length > 0) {
            console.log('\n🏛️ SAMPLE PRS INDIA PARLIAMENT LINKS:');
            results.prsIndiaResults.parliamentLinks.slice(0, 5).forEach((link, index) => {
                console.log(`${index + 1}. ${link.text} - ${link.href}`);
            });
        }
        
        if (results.prsIndiaResults.mpLinks.length > 0) {
            console.log('\n👤 SAMPLE PRS INDIA MP LINKS:');
            results.prsIndiaResults.mpLinks.slice(0, 5).forEach((link, index) => {
                console.log(`${index + 1}. ${link.text} - ${link.href}`);
            });
        }
        
        if (results.ndapResults?.datasets?.length > 0) {
            console.log('\n📁 SAMPLE NDAP DATASETS:');
            results.ndapResults.datasets.slice(0, 5).forEach((dataset, index) => {
                console.log(`${index + 1}. ${dataset.title}`);
                if (dataset.description) console.log(`   Description: ${dataset.description.substring(0, 100)}...`);
                if (dataset.link) console.log(`   Link: ${dataset.link}`);
            });
        }
        
        if (results.mpTrackData?.length > 0) {
            console.log('\n👥 SAMPLE MP TRACK DATA:');
            results.mpTrackData.slice(0, 5).forEach((mp, index) => {
                console.log(`${index + 1}. ${mp.name} - ${mp.constituency} (${mp.party})`);
                if (mp.attendance) console.log(`   Attendance: ${mp.attendance}`);
                if (mp.questions) console.log(`   Questions: ${mp.questions}`);
            });
        }
        
        console.log('\n✅ Robust government data scraping test completed successfully!');
        
        // Save results to file for further analysis
        const fs = require('fs');
        const resultsFile = 'robust-government-scraping-results.json';
        fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
        console.log(`\n💾 Results saved to ${resultsFile}`);
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error(error.stack);
    }
}

// Run the test
testRobustScraper();