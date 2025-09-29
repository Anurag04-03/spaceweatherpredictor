// Mock data for Cosmic Shield - Space Weather Impact Predictor

export const mockSpaceWeatherData = {
  currentConditions: {
    solarWindSpeed: 421.3,
    magneticField: 7.2,
    kpIndex: 2.7,
    riskLevel: "Moderate",
    lastUpdate: "2025-01-27T14:30:00Z"
  },
  
  predictions: [
    {
      date: "2025-01-28",
      solarFlareRisk: 35,
      cmeRisk: 22,
      riskLevel: "Low",
      confidence: 87
    },
    {
      date: "2025-01-29", 
      solarFlareRisk: 68,
      cmeRisk: 45,
      riskLevel: "Moderate",
      confidence: 82
    },
    {
      date: "2025-01-30",
      solarFlareRisk: 89,
      cmeRisk: 76,
      riskLevel: "High",
      confidence: 91
    }
  ],

  historicalData: [
    { date: "2025-01-20", kpIndex: 1.2, flares: 0 },
    { date: "2025-01-21", kpIndex: 2.8, flares: 2 },
    { date: "2025-01-22", kpIndex: 4.1, flares: 1 },
    { date: "2025-01-23", kpIndex: 1.9, flares: 0 },
    { date: "2025-01-24", kpIndex: 3.4, flares: 3 },
    { date: "2025-01-25", kpIndex: 5.7, flares: 5 },
    { date: "2025-01-26", kpIndex: 2.1, flares: 1 },
    { date: "2025-01-27", kpIndex: 2.7, flares: 2 }
  ],

  impactSimulations: {
    satellites: {
      operational: 2847,
      atRisk: 312,
      criticalRisk: 45,
      estimatedDowntime: "2.4 hours",
      economicImpact: "$12.8M"
    },
    communications: {
      hfRadio: "Degraded",
      gpsAccuracy: "Reduced by 15m",
      internetSatellites: "Stable",
      emergencyServices: "Functional"
    },
    astronauts: {
      issCrewRisk: "Low",
      evaRecommendation: "Postpone",
      radiationExposure: "Within limits"
    }
  },

  spaceWeatherTypes: [
    {
      type: "Solar Flares",
      description: "Intense bursts of radiation from the Sun's surface",
      impact: "Radio blackouts, navigation errors",
      duration: "Minutes to hours",
      frequency: "Daily during active periods"
    },
    {
      type: "Coronal Mass Ejections (CME)",
      description: "Massive clouds of solar plasma hurled into space",
      impact: "Satellite damage, power grid disruption",
      duration: "Days",
      frequency: "Several per month"
    },
    {
      type: "Geomagnetic Storms",
      description: "Disturbances in Earth's magnetosphere",
      impact: "Aurora displays, compass deviation",
      duration: "Hours to days", 
      frequency: "100+ per year"
    },
    {
      type: "Solar Energetic Particles",
      description: "High-energy particles accelerated by solar events",
      impact: "Radiation hazard to astronauts",
      duration: "Hours to days",
      frequency: "10-20 per year"
    }
  ],

  teamMembers: [
    {
      name: "Nikita Verma",
      role: "Lead AI Researcher & Space Weather Specialist",
      bio: "PhD in Astrophysics with 8+ years in space weather modeling and machine learning applications",
      expertise: ["Machine Learning", "Solar Physics", "Data Science"],
      image: "https://media.licdn.com/dms/image/v2/D5603AQGlXjDAM-N0nQ/profile-displayphoto-shrink_800_800/B56Zdo50s2GoAc-/0/1749811680866?e=1761782400&v=beta&t=A2VOh_L4qLrtW9wih82zHRVYqjEIlziUlAEiYChuilQ"
    },
    {
      name: "Anurag Srivastava", 
      role: "Senior Software Engineer & System Architect",
      bio: "Full-stack developer specializing in real-time systems and space technology applications",
      expertise: ["System Architecture", "Real-time Processing", "Cloud Infrastructure"],
      image: "https://media.licdn.com/dms/image/v2/D4E03AQGEoe1zh9Mk9Q/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1691770885220?e=1761782400&v=beta&t=6ErBPSwYdejNekQLkgvmqJVQ6Xqmfw0YX2Wva2Z9VWs"
    }
  ],

  roadmapPhases: [
    {
      phase: "Phase 1: Core Predictor",
      timeline: "Q1 2025",
      status: "In Progress",
      features: [
        "Historical data analysis",
        "Basic ML prediction models", 
        "Risk assessment algorithms",
        "Web-based dashboard"
      ]
    },
    {
      phase: "Phase 2: Integration",
      timeline: "Q2 2025", 
      status: "Planned",
      features: [
        "Real-time NOAA data feeds",
        "Satellite operator APIs",
        "Alert notification system",
        "Mobile applications"
      ]
    },
    {
      phase: "Phase 3: AI Augmentation",
      timeline: "Q3 2025",
      status: "Planned", 
      features: [
        "Advanced neural networks",
        "Physics-informed ML models",
        "Ensemble forecasting",
        "Uncertainty quantification"
      ]
    },
    {
      phase: "Phase 4: Global Deployment",
      timeline: "Q4 2025",
      status: "Future",
      features: [
        "Multi-language support",
        "Regional customization",
        "Enterprise integrations",
        "Global monitoring network"
      ]
    }
  ],

  statistics: {
    satellites: {
      total: 8100,
      growthRate: "15% annually",
      economicValue: "$400B+"
    },
    spaceWeatherEvents: {
      severePerYear: 25,
      increaseTrend: "40% over last decade",
      costlyEvents: "$2.6B in damages (2022)"
    },
    predictions: {
      accuracy: "89%",
      falsePositives: "12%",
      leadTime: "72 hours average"
    }
  }
};

export const getRiskColor = (riskLevel) => {
  switch(riskLevel?.toLowerCase()) {
    case 'low': return '#00FFD1';
    case 'moderate': return '#FFD700'; 
    case 'high': return '#FF4444';
    case 'extreme': return '#FF0000';
    default: return '#00FFD1';
  }
};

export const getRiskPercentage = (risk) => {
  if (risk < 30) return 'Low';
  if (risk < 60) return 'Moderate'; 
  if (risk < 80) return 'High';
  return 'Extreme';
};