const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mock candidates endpoint - Updated for Indian elections
app.get('/candidates', (req, res) => {
  const candidates = [
    {
      id: '1',
      name: 'Narendra Modi',
      party: 'Bharatiya Janata Party (BJP)',
      position: 'Prime Minister Candidate',
      state: 'Gujarat',
      constituency: 'Varanasi',
      description: 'Current Prime Minister of India, focusing on economic development, digital India, and infrastructure growth.',
      financial_disclosure: {
        total_assets: 25000000,
        liabilities: 0,
        income_sources: ['Salary', 'Savings', 'Fixed Deposits']
      },
      policy_positions: [
        { issue: 'Economy', position: 'Make India a $5 trillion economy' },
        { issue: 'Infrastructure', position: 'National Infrastructure Pipeline' },
        { issue: 'Digital India', position: 'Expand digital services across rural areas' },
        { issue: 'National Security', position: 'Strong border security and defense modernization' }
      ],
      education: 'MA in Political Science (Gujarat University)',
      experience: 'Chief Minister of Gujarat (2001-2014), Prime Minister (2014-present)'
    },
    {
      id: '2',
      name: 'Rahul Gandhi',
      party: 'Indian National Congress (INC)',
      position: 'Member of Parliament',
      state: 'Kerala',
      constituency: 'Wayanad',
      description: 'Senior Congress leader advocating for social justice, farmer rights, and inclusive development.',
      financial_disclosure: {
        total_assets: 15000000,
        liabilities: 2000000,
        income_sources: ['Salary', 'Family Assets', 'Agricultural Income']
      },
      policy_positions: [
        { issue: 'Social Justice', position: 'Caste census and equitable representation' },
        { issue: 'Farmers', position: 'Loan waiver and MSP guarantee' },
        { issue: 'Employment', position: 'Youth employment guarantee scheme' },
        { issue: 'Healthcare', position: 'Universal healthcare for all citizens' }
      ],
      education: 'BA in Economics (Rollins College, USA), MPhil (Cambridge University)',
      experience: 'Member of Parliament (2004-present), Congress Party President (2017-2019)'
    },
    {
      id: '3',
      name: 'Arvind Kejriwal',
      party: 'Aam Aadmi Party (AAP)',
      position: 'Chief Minister',
      state: 'Delhi',
      constituency: 'New Delhi',
      description: 'Anti-corruption activist turned politician, focusing on education, healthcare, and basic services.',
      financial_disclosure: {
        total_assets: 8000000,
        liabilities: 1500000,
        income_sources: ['Salary', 'Savings', 'Book Royalties']
      },
      policy_positions: [
        { issue: 'Education', position: 'World-class government schools for all' },
        { issue: 'Healthcare', position: 'Free healthcare and mohalla clinics' },
        { issue: 'Electricity', position: 'Free electricity up to 200 units' },
        { issue: 'Corruption', position: 'Zero tolerance for corruption' }
      ],
      education: 'BTech in Mechanical Engineering (IIT Kharagpur)',
      experience: 'Chief Minister of Delhi (2013-2014, 2015-present)'
    },
    {
      id: '4',
      name: 'Mamata Banerjee',
      party: 'All India Trinamool Congress (AITC)',
      position: 'Chief Minister',
      state: 'West Bengal',
      constituency: 'Bhabanipur',
      description: 'Senior leader advocating for federalism, regional development, and social welfare programs.',
      financial_disclosure: {
        total_assets: 12000000,
        liabilities: 800000,
        income_sources: ['Salary', 'Savings', 'Book Royalties']
      },
      policy_positions: [
        { issue: 'Federalism', position: 'Stronger federal structure and state autonomy' },
        { issue: 'Social Welfare', position: 'Universal basic income for poor families' },
        { issue: 'Women Empowerment', position: '50% reservation for women in government jobs' },
        { issue: 'Agriculture', position: 'Special packages for farmers and agricultural workers' }
      ],
      education: 'MA in Islamic History (University of Calcutta), LLB (Jogesh Chandra Chaudhuri Law College)',
      experience: 'Chief Minister of West Bengal (2011-present), Railway Minister (2009-2011)'
    },
    {
      id: '5',
      name: 'Yogi Adityanath',
      party: 'Bharatiya Janata Party (BJP)',
      position: 'Chief Minister',
      state: 'Uttar Pradesh',
      constituency: 'Gorakhpur',
      description: 'Senior BJP leader focusing on law and order, infrastructure development, and cultural preservation.',
      financial_disclosure: {
        total_assets: 18000000,
        liabilities: 0,
        income_sources: ['Salary', 'Savings', 'Religious Institution']
      },
      policy_positions: [
        { issue: 'Law & Order', position: 'Zero tolerance for crime and corruption' },
        { issue: 'Infrastructure', position: 'Metro rail and expressway development' },
        { issue: 'Culture', position: 'Preservation and promotion of Indian culture' },
        { issue: 'Employment', position: 'Skill development and job creation programs' }
      ],
      education: 'BSc in Mathematics (HNB Garhwal University)',
      experience: 'Chief Minister of Uttar Pradesh (2017-present), Member of Parliament (1998-2017)'
    }
  ];
  res.json(candidates);
});

// Mock vote submission
app.post('/vote', (req, res) => {
  const { commitment } = req.body;
  if (!commitment) {
    return res.status(400).json({ error: 'Commitment required' });
  }
  
  // Generate mock vote ID and proof
  const voteId = 'vote_' + Math.random().toString(36).substr(2, 9);
  const proof = {
    commitment: commitment,
    merkle_root: '0x' + Math.random().toString(16).substr(2, 64),
    timestamp: Date.now()
  };
  
  res.json({
    vote_id: voteId,
    proof: proof,
    status: 'committed'
  });
});

// Mock ledger blocks
app.get('/ledger/blocks', (req, res) => {
  const blocks = [
    {
      height: 1,
      hash: '0x' + Math.random().toString(16).substr(2, 64),
      timestamp: Date.now() - 3600000,
      vote_count: 5,
      merkle_root: '0x' + Math.random().toString(16).substr(2, 64)
    },
    {
      height: 2,
      hash: '0x' + Math.random().toString(16).substr(2, 64),
      timestamp: Date.now() - 1800000,
      vote_count: 8,
      merkle_root: '0x' + Math.random().toString(16).substr(2, 64)
    }
  ];
  res.json(blocks);
});

// Mock analytics
app.get('/analytics/summary', (req, res) => {
  const summary = {
    total_votes: 150,
    unique_voters: 142,
    candidate_breakdown: [
      { candidate_id: '1', votes: 75, percentage: 50 },
      { candidate_id: '2', votes: 75, percentage: 50 }
    ],
    demographics: {
      age_groups: {
        '18-25': 25,
        '26-35': 40,
        '36-50': 45,
        '51+': 40
      }
    }
  };
  res.json(summary);
});

// Mock authentication
app.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'admin' && password === 'admin123') {
    res.json({
      token: 'mock_jwt_token_' + Math.random().toString(36).substr(2, 16),
      user: {
        id: '1',
        username: 'admin',
        role: 'Admin'
      }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.listen(PORT, () => {
  console.log(`Mock backend server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET  /health - Health check');
  console.log('  GET  /candidates - Get candidates');
  console.log('  POST /vote - Submit vote');
  console.log('  GET  /ledger/blocks - Get ledger blocks');
  console.log('  GET  /analytics/summary - Get analytics');
  console.log('  POST /auth/login - Admin login');
});