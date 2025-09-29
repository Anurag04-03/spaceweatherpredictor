import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Slider } from '../components/ui/slider';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Play,
  Pause, 
  RotateCcw,
  Satellite,
  Radio,
  Users,
  Zap,
  AlertTriangle,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { mockSpaceWeatherData, getRiskColor, getRiskPercentage } from '../mock';

const Simulation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [solarWindSpeed, setSolarWindSpeed] = useState([400]);
  const [magneticFieldStrength, setMagneticFieldStrength] = useState([5]);
  const [cmeIntensity, setCmeIntensity] = useState([0]);
  const [simulationResults, setSimulationResults] = useState(mockSpaceWeatherData.impactSimulations);

  const runSimulation = () => {
    setIsRunning(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      // Calculate impact based on parameters
      const windFactor = solarWindSpeed[0] / 400;
      const magFactor = magneticFieldStrength[0] / 5;
      const cmeFactor = cmeIntensity[0] / 100;
      
      const totalRisk = (windFactor + magFactor + cmeFactor) / 3;
      
      // Update simulation results based on risk level
      const newResults = {
        satellites: {
          operational: Math.floor(2847 * (1 - totalRisk * 0.3)),
          atRisk: Math.floor(312 * (1 + totalRisk * 2)),
          criticalRisk: Math.floor(45 * (1 + totalRisk * 3)),
          estimatedDowntime: `${(2.4 * (1 + totalRisk)).toFixed(1)} hours`,
          economicImpact: `$${(12.8 * (1 + totalRisk * 2)).toFixed(1)}M`
        },
        communications: {
          hfRadio: totalRisk > 0.6 ? "Severely Degraded" : totalRisk > 0.3 ? "Degraded" : "Normal",
          gpsAccuracy: `Reduced by ${Math.floor(15 * (1 + totalRisk))}m`,
          internetSatellites: totalRisk > 0.8 ? "Compromised" : "Stable",
          emergencyServices: totalRisk > 0.9 ? "Limited" : "Functional"
        },
        astronauts: {
          issCrewRisk: totalRisk > 0.7 ? "High" : totalRisk > 0.4 ? "Moderate" : "Low",
          evaRecommendation: totalRisk > 0.5 ? "Cancel" : totalRisk > 0.3 ? "Postpone" : "Proceed",
          radiationExposure: totalRisk > 0.6 ? "Above safe limits" : "Within limits"
        }
      };
      
      setSimulationResults(newResults);
      setIsRunning(false);
    }, 2000);
  };

  const resetSimulation = () => {
    setSolarWindSpeed([400]);
    setMagneticFieldStrength([5]);
    setCmeIntensity([0]);
    setSimulationResults(mockSpaceWeatherData.impactSimulations);
  };

  const getOverallRiskLevel = () => {
    const windRisk = (solarWindSpeed[0] - 300) / 500 * 100;
    const magRisk = (magneticFieldStrength[0] - 3) / 15 * 100;
    const cmeRisk = cmeIntensity[0];
    const avgRisk = Math.max(0, Math.min(100, (windRisk + magRisk + cmeRisk) / 3));
    
    return getRiskPercentage(avgRisk);
  };

  const scenarioPresets = [
    {
      name: "Quiet Conditions",
      description: "Typical space weather with minimal impact",
      params: { wind: 350, magnetic: 4, cme: 0 }
    },
    {
      name: "Moderate Storm",
      description: "Active conditions with noticeable effects",
      params: { wind: 500, magnetic: 8, cme: 40 }
    },
    {
      name: "Severe Event",
      description: "Major geomagnetic storm scenario",
      params: { wind: 700, magnetic: 15, cme: 80 }
    },
    {
      name: "Extreme Storm",
      description: "Worst-case scenario with maximum impact",
      params: { wind: 900, magnetic: 25, cme: 100 }
    }
  ];

  const loadPreset = (preset) => {
    setSolarWindSpeed([preset.params.wind]);
    setMagneticFieldStrength([preset.params.magnetic]);
    setCmeIntensity([preset.params.cme]);
  };

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      <div className="dark-full-container py-8">
        <div className="dark-content-container">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="display-medium mb-4">Space Weather Impact Simulator</h1>
            <p className="body-large text-text-secondary max-w-3xl mx-auto">
              Explore how different space weather conditions affect satellites, communications, and human safety. 
              Adjust parameters to see real-time impact predictions powered by our AI models.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Controls Panel */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="heading-2 text-text-primary">Simulation Controls</CardTitle>
                  <Badge 
                    style={{ 
                      backgroundColor: getRiskColor(getOverallRiskLevel()), 
                      color: '#000000',
                      width: 'fit-content'
                    }}
                  >
                    {getOverallRiskLevel()} Risk
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Solar Wind Speed */}
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <label className="body-medium text-text-primary">Solar Wind Speed</label>
                      <span className="body-medium text-brand-primary">{solarWindSpeed[0]} km/s</span>
                    </div>
                    <Slider
                      value={solarWindSpeed}
                      onValueChange={setSolarWindSpeed}
                      max={1000}
                      min={250}
                      step={10}
                      className="w-full"
                    />
                    <p className="body-small text-text-muted">Normal: 300-500 km/s</p>
                  </div>

                  {/* Magnetic Field Strength */}
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <label className="body-medium text-text-primary">Magnetic Field Strength</label>
                      <span className="body-medium text-brand-primary">{magneticFieldStrength[0]} nT</span>
                    </div>
                    <Slider
                      value={magneticFieldStrength}
                      onValueChange={setMagneticFieldStrength}
                      max={30}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <p className="body-small text-text-muted">Normal: 3-7 nT</p>
                  </div>

                  {/* CME Intensity */}
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <label className="body-medium text-text-primary">CME Intensity</label>
                      <span className="body-medium text-brand-primary">{cmeIntensity[0]}%</span>
                    </div>
                    <Slider
                      value={cmeIntensity}
                      onValueChange={setCmeIntensity}
                      max={100}
                      min={0}
                      step={5}
                      className="w-full"
                    />
                    <p className="body-small text-text-muted">0% = No CME, 100% = Extreme Event</p>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex gap-3">
                    <Button 
                      onClick={runSimulation}
                      disabled={isRunning}
                      className="btn-primary flex-1"
                    >
                      {isRunning ? (
                        <>
                          <Pause size={16} />
                          Running...
                        </>
                      ) : (
                        <>
                          <Play size={16} />
                          Run Simulation
                        </>
                      )}
                    </Button>
                    <Button 
                      onClick={resetSimulation}
                      className="btn-secondary"
                    >
                      <RotateCcw size={16} />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Scenario Presets */}
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="heading-3 text-text-primary">Quick Scenarios</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scenarioPresets.map((preset, index) => (
                    <div key={index} className="space-y-2">
                      <Button
                        onClick={() => loadPreset(preset)}
                        variant="outline"
                        className="w-full justify-start"
                      >
                        {preset.name}
                      </Button>
                      <p className="body-small text-text-muted px-3">{preset.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Results Panel */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="impacts" className="w-full">
                <TabsList className="grid grid-cols-3 w-full mb-6 bg-bg-secondary">
                  <TabsTrigger value="impacts">Impact Results</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="economics">Economics</TabsTrigger>
                </TabsList>

                <TabsContent value="impacts" className="space-y-6">
                  {/* Satellite Impact */}
                  <Card className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                        <Satellite className="text-brand-primary" />
                        Satellite Systems
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="heading-2 text-green-400">{simulationResults.satellites.operational.toLocaleString()}</div>
                          <div className="body-small text-text-muted">Operational</div>
                        </div>
                        <div className="text-center">
                          <div className="heading-2 text-yellow-400">{simulationResults.satellites.atRisk.toLocaleString()}</div>
                          <div className="body-small text-text-muted">At Risk</div>
                        </div>
                        <div className="text-center">
                          <div className="heading-2 text-red-400">{simulationResults.satellites.criticalRisk.toLocaleString()}</div>
                          <div className="body-small text-text-muted">Critical Risk</div>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-bg-primary border border-border-subtle">
                        <div className="flex justify-between">
                          <span className="body-medium text-text-muted">Expected Downtime</span>
                          <span className="body-medium text-brand-primary">{simulationResults.satellites.estimatedDowntime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Communications Impact */}
                  <Card className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                        <Radio className="text-brand-primary" />
                        Communications
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">HF Radio</span>
                          <Badge variant={simulationResults.communications.hfRadio === "Normal" ? "default" : "destructive"}>
                            {simulationResults.communications.hfRadio}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">GPS Accuracy</span>
                          <span className="body-medium text-yellow-400">{simulationResults.communications.gpsAccuracy}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">Internet Satellites</span>
                          <Badge variant={simulationResults.communications.internetSatellites === "Stable" ? "default" : "destructive"}>
                            {simulationResults.communications.internetSatellites}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">Emergency Services</span>
                          <Badge variant={simulationResults.communications.emergencyServices === "Functional" ? "default" : "destructive"}>
                            {simulationResults.communications.emergencyServices}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Human Safety */}
                  <Card className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                        <Users className="text-brand-primary" />
                        Human Safety
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">ISS Crew Risk</span>
                          <Badge 
                            variant={
                              simulationResults.astronauts.issCrewRisk === "Low" ? "default" :
                              simulationResults.astronauts.issCrewRisk === "Moderate" ? "secondary" : "destructive"
                            }
                          >
                            {simulationResults.astronauts.issCrewRisk}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">EVA Recommendation</span>
                          <Badge 
                            variant={
                              simulationResults.astronauts.evaRecommendation === "Proceed" ? "default" : "destructive"
                            }
                          >
                            {simulationResults.astronauts.evaRecommendation}
                          </Badge>
                        </div>
                        <div className="p-3 bg-bg-primary border border-border-subtle">
                          <div className="body-small text-text-muted">Radiation Exposure</div>
                          <div className="body-medium text-text-primary">{simulationResults.astronauts.radiationExposure}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="timeline" className="space-y-6">
                  <Card className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary">Event Timeline Simulation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="relative">
                          {/* Timeline visualization */}
                          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-brand-primary"></div>
                          
                          <div className="space-y-6">
                            <div className="relative pl-12">
                              <div className="absolute left-2 w-4 h-4 bg-brand-primary rounded-full -translate-x-2"></div>
                              <div className="body-small text-text-muted">T+0 minutes</div>
                              <div className="body-medium text-text-primary">Solar flare detected</div>
                            </div>
                            
                            <div className="relative pl-12">
                              <div className="absolute left-2 w-4 h-4 bg-brand-primary rounded-full -translate-x-2"></div>
                              <div className="body-small text-text-muted">T+8 minutes</div>
                              <div className="body-medium text-text-primary">High-energy particles arrive at Earth</div>
                            </div>
                            
                            <div className="relative pl-12">
                              <div className="absolute left-2 w-4 h-4 bg-yellow-400 rounded-full -translate-x-2"></div>
                              <div className="body-small text-text-muted">T+15-30 minutes</div>
                              <div className="body-medium text-text-primary">Radio blackouts begin</div>
                            </div>
                            
                            <div className="relative pl-12">
                              <div className="absolute left-2 w-4 h-4 bg-yellow-400 rounded-full -translate-x-2"></div>
                              <div className="body-small text-text-muted">T+1-3 days</div>
                              <div className="body-medium text-text-primary">CME impact, geomagnetic storm begins</div>
                            </div>
                            
                            <div className="relative pl-12">
                              <div className="absolute left-2 w-4 h-4 bg-red-400 rounded-full -translate-x-2"></div>
                              <div className="body-small text-text-muted">T+1-7 days</div>
                              <div className="body-medium text-text-primary">Peak satellite and infrastructure impacts</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="economics" className="space-y-6">
                  <Card className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                        <DollarSign className="text-brand-primary" />
                        Economic Impact Assessment
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="text-center">
                            <div className="display-medium text-brand-primary">{simulationResults.satellites.economicImpact}</div>
                            <div className="body-medium text-text-muted">Direct Satellite Losses</div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="body-small text-text-secondary">Satellite replacement</span>
                              <span className="body-small text-text-primary">$8.2M</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="body-small text-text-secondary">Service downtime</span>
                              <span className="body-small text-text-primary">$3.1M</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="body-small text-text-secondary">Emergency repairs</span>
                              <span className="body-small text-text-primary">$1.5M</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="heading-3 text-text-primary">Indirect Costs</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="body-small text-text-secondary">Aviation rerouting</span>
                              <span className="body-small text-text-primary">$2.3M</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="body-small text-text-secondary">Grid maintenance</span>
                              <span className="body-small text-text-primary">$1.8M</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="body-small text-text-secondary">Lost productivity</span>
                              <span className="body-small text-text-primary">$4.7M</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;