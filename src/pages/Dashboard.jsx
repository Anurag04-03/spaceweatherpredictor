import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  Satellite, 
  Zap, 
  Radio,
  Users,
  RefreshCw
} from 'lucide-react';
import { mockSpaceWeatherData, getRiskColor, getRiskPercentage } from '../mock';

const Dashboard = () => {
  const [currentData, setCurrentData] = useState(mockSpaceWeatherData.currentConditions);
  const [predictions, setPredictions] = useState(mockSpaceWeatherData.predictions);
  const [historicalData, setHistoricalData] = useState(mockSpaceWeatherData.historicalData);
  const [impacts, setImpacts] = useState(mockSpaceWeatherData.impactSimulations);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const refreshData = () => {
    // Simulate data refresh with slight variations
    setCurrentData({
      ...currentData,
      solarWindSpeed: (400 + Math.random() * 100).toFixed(1),
      magneticField: (5 + Math.random() * 5).toFixed(1),
      kpIndex: (1 + Math.random() * 4).toFixed(1),
    });
    setLastUpdate(new Date());
  };

  useEffect(() => {
    const interval = setInterval(refreshData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const RiskMeter = ({ value, label, max = 100 }) => {
    const riskLevel = getRiskPercentage(value);
    const color = getRiskColor(riskLevel);
    
    return (
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="body-small text-text-secondary">{label}</span>
          <Badge style={{ backgroundColor: color, color: '#000000' }}>
            {riskLevel}
          </Badge>
        </div>
        <Progress value={value} className="h-2" />
        <div className="text-right body-small text-text-muted">{value}%</div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      <div className="dark-full-container py-8">
        <div className="dark-content-container">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="display-medium mb-2">Space Weather Dashboard</h1>
              <p className="body-medium text-text-secondary">
                Real-time monitoring and AI-powered predictions
              </p>
            </div>
            <button 
              onClick={refreshData}
              className="btn-secondary flex items-center gap-2"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {/* Current Conditions Alert */}
             <Alert className="mb-8 border-brand-primary bg-bg-secondary">
               <Activity className="h-4 w-4 text-brand-primary" />
                     <AlertDescription className="text-text-primary">
                        <span className="text-white">Current space weather conditions:</span>{" "}
                         <strong className="text-white">{currentData.riskLevel}</strong>
                         <span className="text-white ml-2">
                         Last updated: {lastUpdate.toLocaleTimeString()}
                </span>
              </AlertDescription>
            </Alert>



          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid grid-cols-4 w-full mb-8 bg-bg-secondary">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
              <TabsTrigger value="impacts">Impacts</TabsTrigger>
              <TabsTrigger value="historical">Historical</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Current Conditions Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader className="pb-2">
                    <CardTitle className="body-medium text-text-secondary flex items-center gap-2">
                      <Zap size={16} className="text-brand-primary" />
                      Solar Wind Speed
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="heading-1 text-brand-primary">{currentData.solarWindSpeed}</div>
                    <div className="body-small text-text-muted">km/s</div>
                  </CardContent>
                </Card>

                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader className="pb-2">
                    <CardTitle className="body-medium text-text-secondary flex items-center gap-2">
                      <TrendingUp size={16} className="text-brand-primary" />
                      Magnetic Field
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="heading-1 text-brand-primary">{currentData.magneticField}</div>
                    <div className="body-small text-text-muted">nT</div>
                  </CardContent>
                </Card>

                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader className="pb-2">
                    <CardTitle className="body-medium text-text-secondary flex items-center gap-2">
                      <Activity size={16} className="text-brand-primary" />
                      Kp Index
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="heading-1 text-brand-primary">{currentData.kpIndex}</div>
                    <div className="body-small text-text-muted">Geomagnetic Activity</div>
                  </CardContent>
                </Card>

                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader className="pb-2">
                    <CardTitle className="body-medium text-text-secondary flex items-center gap-2">
                      <AlertTriangle size={16} className="text-brand-primary" />
                      Risk Level
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="heading-2 text-text-primary">{currentData.riskLevel}</div>
                    <div className="body-small text-text-muted">Current Status</div>
                  </CardContent>
                </Card>
              </div>

              {/* Real-time Chart Placeholder */}
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="heading-3 text-text-primary">
                    Real-time Solar Wind & Magnetic Field
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-bg-primary border border-border-subtle flex items-center justify-center">
                    <p className="body-medium text-text-muted">Live Chart Data Visualization</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="predictions" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {predictions.map((pred, index) => (
                  <Card key={index} className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary">
                        {new Date(pred.date).toLocaleDateString()}
                      </CardTitle>
                      <Badge 
                        style={{ 
                          backgroundColor: getRiskColor(pred.riskLevel), 
                          color: '#000000',
                          width: 'fit-content'
                        }}
                      >
                        {pred.riskLevel}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <RiskMeter 
                        value={pred.solarFlareRisk} 
                        label="Solar Flare Risk"
                      />
                      <RiskMeter 
                        value={pred.cmeRisk} 
                        label="CME Risk"
                      />
                      <div className="pt-2 border-t border-border-subtle">
                        <div className="flex justify-between items-center">
                          <span className="body-small text-text-muted">AI Confidence</span>
                          <span className="body-small text-brand-primary">{pred.confidence}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="impacts" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader>
                    <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                      <Satellite size={16} className="text-brand-primary" />
                      Satellites
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">Operational</span>
                      <span className="body-small text-text-primary">{impacts.satellites.operational.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">At Risk</span>
                      <span className="body-small text-yellow-400">{impacts.satellites.atRisk.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">Critical Risk</span>
                      <span className="body-small text-red-400">{impacts.satellites.criticalRisk.toLocaleString()}</span>
                    </div>
                    <div className="pt-2 border-t border-border-subtle">
                      <div className="body-small text-text-muted">Est. Downtime</div>
                      <div className="body-medium text-brand-primary">{impacts.satellites.estimatedDowntime}</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader>
                    <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                      <Radio size={16} className="text-brand-primary" />
                      Communications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">HF Radio</span>
                      <span className="body-small text-yellow-400">{impacts.communications.hfRadio}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">GPS Accuracy</span>
                      <span className="body-small text-yellow-400">{impacts.communications.gpsAccuracy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">Internet Satellites</span>
                      <span className="body-small text-text-primary">{impacts.communications.internetSatellites}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">Emergency Services</span>
                      <span className="body-small text-text-primary">{impacts.communications.emergencyServices}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-bg-secondary border-border-subtle">
                  <CardHeader>
                    <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                      <Users size={16} className="text-brand-primary" />
                      Astronaut Safety
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">ISS Crew Risk</span>
                      <span className="body-small text-text-primary">{impacts.astronauts.issCrewRisk}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="body-small text-text-muted">EVA Status</span>
                      <span className="body-small text-yellow-400">{impacts.astronauts.evaRecommendation}</span>
                    </div>
                    <div className="pt-2 border-t border-border-subtle">
                      <div className="body-small text-text-muted">Radiation Exposure</div>
                      <div className="body-medium text-text-primary">{impacts.astronauts.radiationExposure}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="historical" className="space-y-6">
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="heading-3 text-text-primary">
                    Historical Data Trends (Last 7 Days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {historicalData.map((data, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-bg-primary border border-border-subtle">
                        <div>
                          <div className="body-medium text-text-primary">{data.date}</div>
                          <div className="body-small text-text-muted">{data.flares} solar flares detected</div>
                        </div>
                        <div className="text-right">
                          <div className="body-medium text-brand-primary">Kp: {data.kpIndex}</div>
                          <div className="body-small text-text-muted">
                            {data.kpIndex > 4 ? 'Storm' : data.kpIndex > 2 ? 'Active' : 'Quiet'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;