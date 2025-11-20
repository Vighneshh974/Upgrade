const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Load scraped data
let politicianData = [];
let scrapingStats = {
    total_politicians: 0,
    total_lok_sabha: 0,
    total_rajya_sabha: 0,
    total_parties: 0,
    total_constituencies: 0,
    last_scraped: new Date().toISOString(),
    sources: []
};

// Load data from our scraping results
function loadScrapedData() {
    try {
        // Load MP Track data
        const mpTrackPath = path.join(__dirname, 'mp-track-scraping-results.json');
        if (fs.existsSync(mpTrackPath)) {
            const mpTrackData = JSON.parse(fs.readFileSync(mpTrackPath, 'utf8'));
            if (mpTrackData.mpTrackData && mpTrackData.mpTrackData.length > 0) {
                // Process the MP Track data
                const processedData = mpTrackData.mpTrackData.map((mp, index) => ({
                    id: `mp_${index + 1}`,
                    name: mp.name || 'Unknown MP',
                    constituency: mp.constituency || null,
                    state: extractStateFromConstituency(mp.constituency) || null,
                    party: mp.party || null,
                    house: 'Lok Sabha',
                    attendance_record: mp.attendance || null,
                    questions_asked: extractNumberFromText(mp.questions) || null,
                    debates_participated: null,
                    bills_introduced: null,
                    image_url: null,
                    profile_url: null,
                    source: mp.source || 'prsindia.org',
                    scraped_at: new Date().toISOString(),
                    last_updated: new Date().toISOString()
                }));
                
                politicianData.push(...processedData);
            }
        }
        
        // Load refined MP data
        const refinedPath = path.join(__dirname, 'refined-mp-scraping-results.json');
        if (fs.existsSync(refinedPath)) {
            const refinedData = JSON.parse(fs.readFileSync(refinedPath, 'utf8'));
            if (refinedData.combinedMPData && refinedData.combinedMPData.length > 0) {
                const processedData = refinedData.combinedMPData.map((mp, index) => ({
                    id: `refined_${index + 1}`,
                    name: mp.name || 'Unknown MP',
                    constituency: mp.constituency || null,
                    state: extractStateFromConstituency(mp.constituency) || null,
                    party: mp.party || null,
                    house: mp.house || 'Lok Sabha',
                    attendance_record: null,
                    questions_asked: null,
                    debates_participated: null,
                    bills_introduced: null,
                    image_url: null,
                    profile_url: mp.profileUrl || null,
                    source: mp.source || 'prsindia.org',
                    scraped_at: new Date().toISOString(),
                    last_updated: new Date().toISOString()
                }));
                
                politicianData.push(...processedData);
            }
        }
        
        // Load robust government data
        const robustPath = path.join(__dirname, 'robust-government-scraping-results.json');
        if (fs.existsSync(robustPath)) {
            const robustData = JSON.parse(fs.readFileSync(robustPath, 'utf8'));
            // Process any politician data from robust scraping
        }
        
        // Load comprehensive government data
        const comprehensivePath = path.join(__dirname, 'comprehensive-scraping-results.json');
        if (fs.existsSync(comprehensivePath)) {
            const comprehensiveData = JSON.parse(fs.readFileSync(comprehensivePath, 'utf8'));
            // Process any politician data from comprehensive scraping
        }
        
        // Update stats
        updateScrapingStats();
        
        console.log(`✅ Loaded ${politicianData.length} politicians from scraped data`);
    } catch (error) {
        console.error('❌ Error loading scraped data:', error.message);
        // Create sample data if no scraped data is available
        createSampleData();
    }
}

function extractStateFromConstituency(constituency) {
    if (!constituency) return null;
    
    // Common state patterns in constituency names
    const statePatterns = {
        'Delhi': ['Delhi', 'New Delhi', 'East Delhi', 'West Delhi', 'North Delhi', 'South Delhi'],
        'Uttar Pradesh': ['Uttar Pradesh', 'UP', 'Lucknow', 'Varanasi', 'Allahabad', 'Kanpur'],
        'Maharashtra': ['Maharashtra', 'Mumbai', 'Pune', 'Nagpur', 'Thane'],
        'West Bengal': ['West Bengal', 'Kolkata', 'Howrah', 'Darjeeling'],
        'Tamil Nadu': ['Tamil Nadu', 'Chennai', 'Madurai', 'Coimbatore'],
        'Kerala': ['Kerala', 'Thiruvananthapuram', 'Kochi', 'Kollam'],
        'Karnataka': ['Karnataka', 'Bangalore', 'Mysore', 'Hubli'],
        'Gujarat': ['Gujarat', 'Ahmedabad', 'Surat', 'Vadodara'],
        'Rajasthan': ['Rajasthan', 'Jaipur', 'Jodhpur', 'Udaipur'],
        'Punjab': ['Punjab', 'Amritsar', 'Ludhiana'],
        'Haryana': ['Haryana', 'Gurgaon', 'Faridabad'],
        'Bihar': ['Bihar', 'Patna', 'Gaya'],
        'Odisha': ['Odisha', 'Bhubaneswar', 'Cuttack'],
        'Assam': ['Assam', 'Guwahati'],
        'Jharkhand': ['Jharkhand', 'Ranchi'],
        'Chhattisgarh': ['Chhattisgarh', 'Raipur'],
        'Himachal Pradesh': ['Himachal Pradesh', 'Shimla'],
        'Uttarakhand': ['Uttarakhand', 'Dehradun'],
        'Goa': ['Goa'],
        'Manipur': ['Manipur'],
        'Meghalaya': ['Meghalaya'],
        'Mizoram': ['Mizoram'],
        'Nagaland': ['Nagaland'],
        'Sikkim': ['Sikkim'],
        'Tripura': ['Tripura'],
        'Arunachal Pradesh': ['Arunachal Pradesh'],
        'Jammu and Kashmir': ['Jammu', 'Kashmir', 'Srinagar'],
        'Ladakh': ['Ladakh']
    };
    
    for (const [state, patterns] of Object.entries(statePatterns)) {
        for (const pattern of patterns) {
            if (constituency.toLowerCase().includes(pattern.toLowerCase())) {
                return state;
            }
        }
    }
    
    return null;
}

function extractNumberFromText(text) {
    if (!text) return null;
    const match = text.match(/\d+/);
    return match ? parseInt(match[0]) : null;
}

function createSampleData() {
    console.log('Creating sample politician data...');
    
    politicianData = [
        {
            id: '1',
            name: 'Narendra Modi',
            constituency: 'Varanasi',
            state: 'Uttar Pradesh',
            party: 'BJP',
            house: 'Lok Sabha',
            attendance_record: '85%',
            questions_asked: 12,
            debates_participated: 25,
            bills_introduced: 8,
            image_url: 'https://example.com/modi.jpg',
            profile_url: 'https://prsindia.org/mp/narendra-modi',
            source: 'prsindia.org',
            scraped_at: new Date().toISOString(),
            last_updated: new Date().toISOString()
        },
        {
            id: '2',
            name: 'Rahul Gandhi',
            constituency: 'Wayanad',
            state: 'Kerala',
            party: 'INC',
            house: 'Lok Sabha',
            attendance_record: '78%',
            questions_asked: 45,
            debates_participated: 32,
            bills_introduced: 15,
            image_url: 'https://example.com/rahul.jpg',
            profile_url: 'https://prsindia.org/mp/rahul-gandhi',
            source: 'prsindia.org',
            scraped_at: new Date().toISOString(),
            last_updated: new Date().toISOString()
        },
        {
            id: '3',
            name: 'Mamata Banerjee',
            constituency: 'Kolkata Dakshin',
            state: 'West Bengal',
            party: 'AITC',
            house: 'Lok Sabha',
            attendance_record: '82%',
            questions_asked: 28,
            debates_participated: 18,
            bills_introduced: 6,
            image_url: 'https://example.com/mamata.jpg',
            profile_url: 'https://prsindia.org/mp/mamata-banerjee',
            source: 'prsindia.org',
            scraped_at: new Date().toISOString(),
            last_updated: new Date().toISOString()
        }
    ];
    
    updateScrapingStats();
    console.log('✅ Created sample data with 3 politicians');
}

function updateScrapingStats() {
    const lokSabhaCount = politicianData.filter(mp => mp.house === 'Lok Sabha').length;
    const rajyaSabhaCount = politicianData.filter(mp => mp.house === 'Rajya Sabha').length;
    const uniqueParties = new Set(politicianData.map(mp => mp.party).filter(Boolean)).size;
    const uniqueConstituencies = new Set(politicianData.map(mp => mp.constituency).filter(Boolean)).size;
    const uniqueStates = new Set(politicianData.map(mp => mp.state).filter(Boolean)).size;
    
    scrapingStats = {
        total_politicians: politicianData.length,
        total_lok_sabha: lokSabhaCount,
        total_rajya_sabha: rajyaSabhaCount,
        total_parties: uniqueParties,
        total_constituencies: uniqueConstituencies,
        last_scraped: new Date().toISOString(),
        sources: [
            {
                source: 'prsindia.org',
                count: politicianData.filter(mp => mp.source.includes('prsindia')).length,
                last_updated: new Date().toISOString()
            }
        ]
    };
}

// API Routes

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'politician-data-api',
        version: '1.0.0'
    });
});

// Get all politicians with filtering
app.get('/api/politicians', (req, res) => {
    try {
        const { name, constituency, party, state, house, limit = 20, offset = 0 } = req.query;
        
        let filteredData = politicianData.filter(mp => {
            if (name && !mp.name.toLowerCase().includes(name.toLowerCase())) return false;
            if (constituency && !mp.constituency?.toLowerCase().includes(constituency.toLowerCase())) return false;
            if (party && !mp.party?.toLowerCase().includes(party.toLowerCase())) return false;
            if (state && !mp.state?.toLowerCase().includes(state.toLowerCase())) return false;
            if (house && !mp.house.toLowerCase().includes(house.toLowerCase())) return false;
            return true;
        });
        
        const total = filteredData.length;
        const paginatedData = filteredData.slice(parseInt(offset), parseInt(offset) + parseInt(limit));
        
        res.json({
            politicians: paginatedData,
            total,
            limit: parseInt(limit),
            offset: parseInt(offset)
        });
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch politicians',
            message: error.message
        });
    }
});

// Get politician by ID
app.get('/api/politicians/:id', (req, res) => {
    try {
        const politician = politicianData.find(mp => mp.id === req.params.id);
        
        if (!politician) {
            return res.status(404).json({
                error: 'Politician not found',
                id: req.params.id
            });
        }
        
        res.json(politician);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch politician',
            message: error.message
        });
    }
});

// Get scraping statistics
app.get('/api/politicians/stats', (req, res) => {
    try {
        res.json(scrapingStats);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch scraping statistics',
            message: error.message
        });
    }
});

// Get unique values for filtering
app.get('/api/politicians/filters', (req, res) => {
    try {
        const parties = [...new Set(politicianData.map(mp => mp.party).filter(Boolean))].sort();
        const states = [...new Set(politicianData.map(mp => mp.state).filter(Boolean))].sort();
        const houses = [...new Set(politicianData.map(mp => mp.house))].sort();
        
        res.json({
            parties,
            states,
            houses
        });
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch filter options',
            message: error.message
        });
    }
});

// Refresh data endpoint (admin only - would need authentication in production)
app.post('/api/politicians/refresh', (req, res) => {
    try {
        loadScrapedData();
        res.json({
            message: 'Politician data refreshed successfully',
            total_politicians: politicianData.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            error: 'Failed to refresh politician data',
            message: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Politician Data API server running on port ${PORT}`);
    loadScrapedData();
});

module.exports = app;