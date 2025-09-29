import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { 
  Sun, 
  Zap, 
  Shield, 
  Satellite,
  Users,
  Radio,
  AlertTriangle,
  TrendingUp,
  Globe,
  Activity
} from 'lucide-react';
import { mockSpaceWeatherData } from '../mock';

const Education = () => {
  const { spaceWeatherTypes } = mockSpaceWeatherData;
  const [selectedType, setSelectedType] = useState(spaceWeatherTypes[0]);

  const impactCategories = [
    {
      title: "Technology & Infrastructure",
      icon: <Satellite className="w-6 h-6 text-brand-primary" />,
      impacts: [
        "Satellite operations disruption",
        "GPS navigation errors", 
        "Power grid fluctuations",
        "Aviation route diversions",
        "Communication blackouts"
      ]
    },
    {
      title: "Human Safety",
      icon: <Users className="w-6 h-6 text-brand-primary" />,
      impacts: [
        "Increased radiation exposure for astronauts",
        "Health risks for airline crews and passengers",
        "ISS mission postponements",
        "Lunar mission planning considerations",
        "Arctic flight path restrictions"
      ]
    },
    {
      title: "Economic Consequences", 
      icon: <TrendingUp className="w-6 h-6 text-brand-primary" />,
      impacts: [
        "$2.6B+ in annual damages",
        "Satellite replacement costs",
        "Emergency power grid maintenance",
        "Aviation fuel costs from rerouting",
        "Lost productivity from outages"
      ]
    }
  ];

  const protectionMethods = [
    {
      method: "Early Warning Systems",
      description: "AI-powered prediction models provide 24-72 hour advance notice",
      effectiveness: "High",
      icon: <AlertTriangle className="w-8 h-8 text-brand-primary" />
    },
    {
      method: "Satellite Shielding",
      description: "Radiation-hardened components and protective materials",
      effectiveness: "Medium",
      icon: <Shield className="w-8 h-8 text-brand-primary" />
    },
    {
      method: "Power Grid Protection",
      description: "Grid operators use predictions to implement protective measures",
      effectiveness: "High", 
      icon: <Zap className="w-8 h-8 text-brand-primary" />
    },
    {
      method: "Mission Planning",
      description: "Space agencies adjust EVA schedules and mission timelines",
      effectiveness: "Very High",
      icon: <Globe className="w-8 h-8 text-brand-primary" />
    }
  ];

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      <div className="dark-full-container py-8">
        <div className="dark-content-container">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="display-medium mb-6">Understanding Space Weather</h1>
            <p className="body-large text-text-secondary max-w-3xl mx-auto">
              Learn about the invisible forces from space that affect our technology, safety, and daily lives. 
              Understanding space weather is crucial for protecting our increasingly connected world.
            </p>
          </div>

          <Tabs defaultValue="basics" className="w-full">
            <TabsList className="grid grid-cols-4 w-full mb-8 bg-bg-secondary">
              <TabsTrigger value="basics">Basics</TabsTrigger>
              <TabsTrigger value="types">Event Types</TabsTrigger>
              <TabsTrigger value="impacts">Impacts</TabsTrigger>
              <TabsTrigger value="protection">Protection</TabsTrigger>
            </TabsList>

            <TabsContent value="basics" className="space-y-8">
              {/* What is Space Weather */}
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="display-medium text-text-primary flex items-center gap-3">
                    <Sun className="w-10 h-10 text-brand-primary" />
                    What is Space Weather?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="body-large text-text-secondary">
                    Space weather refers to the environmental conditions in space as influenced by the Sun and 
                    the solar wind. Just like terrestrial weather affects life on Earth, space weather can 
                    significantly impact technology and human activities both in space and on the ground.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="heading-2 text-brand-primary">Key Components</h3>
                      <ul className="space-y-2">
                        <li className="body-medium text-text-secondary flex items-center gap-2">
                          <Activity size={16} className="text-brand-primary" />
                          Solar wind particles
                        </li>
                        <li className="body-medium text-text-secondary flex items-center gap-2">
                          <Activity size={16} className="text-brand-primary" />
                          Magnetic field variations
                        </li>
                        <li className="body-medium text-text-secondary flex items-center gap-2">
                          <Activity size={16} className="text-brand-primary" />
                          Radiation levels
                        </li>
                        <li className="body-medium text-text-secondary flex items-center gap-2">
                          <Activity size={16} className="text-brand-primary" />
                          Plasma density changes
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="heading-2 text-brand-primary">Measurement Scale</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">Quiet (Kp 0-2)</span>
                          <Badge className="bg-green-500 text-black">Safe</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">Active (Kp 3-4)</span>
                          <Badge className="bg-yellow-500 text-black">Caution</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="body-medium text-text-secondary">Storm (Kp 5-9)</span>
                          <Badge className="bg-red-500 text-black">Alert</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* The Sun-Earth Connection */}
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="heading-2 text-text-primary">The Sun-Earth Connection</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <Sun className="w-16 h-16 text-brand-primary mx-auto mb-4" />
                      <h4 className="heading-3 mb-2">Solar Activity</h4>
                      <p className="body-small text-text-secondary">
                        The Sun's magnetic field creates solar flares and coronal mass ejections
                      </p>
                    </div>
                    <div className="text-center">
                      <Radio className="w-16 h-16 text-brand-primary mx-auto mb-4" />
                      <h4 className="heading-3 mb-2">Solar Wind</h4>
                      <p className="body-small text-text-secondary">
                        Charged particles travel 93 million miles in 1-3 days to reach Earth
                      </p>
                    </div>
                    <div className="text-center">
                      <Globe className="w-16 h-16 text-brand-primary mx-auto mb-4" />
                      <h4 className="heading-3 mb-2">Earth's Response</h4>
                      <p className="body-small text-text-secondary">
                        Our magnetosphere deflects most particles but some penetrate and cause effects
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="types" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Event Types List */}
                <div className="space-y-4">
                  <h2 className="heading-2 text-text-primary mb-6">Space Weather Events</h2>
                  {spaceWeatherTypes.map((type, index) => (
                    <Card 
                      key={index} 
                      className={`cursor-pointer transition-all duration-200 ${
                        selectedType === type 
                          ? 'bg-brand-primary bg-opacity-10 border-brand-primary' 
                          : 'bg-bg-secondary border-border-subtle hover:border-brand-primary'
                      }`}
                      onClick={() => setSelectedType(type)}
                    >
                      <CardContent className="p-4">
                        <h3 className="heading-3 text-text-primary mb-2">{type.type}</h3>
                        <p className="body-small text-text-secondary">{type.description}</p>
                        <div className="flex gap-2 mt-3">
                          <Badge variant="outline">Frequency: {type.frequency}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Selected Event Details */}
                <div className="sticky top-24">
                  <Card className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-2 text-brand-primary">{selectedType.type}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="heading-3 text-text-primary mb-2">Description</h4>
                        <p className="body-medium text-text-secondary">{selectedType.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="heading-3 text-text-primary mb-2">Primary Impacts</h4>
                        <p className="body-medium text-text-secondary">{selectedType.impact}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h5 className="body-medium text-text-muted">Duration</h5>
                          <p className="body-medium text-text-primary">{selectedType.duration}</p>
                        </div>
                        <div>
                          <h5 className="body-medium text-text-muted">Frequency</h5>
                          <p className="body-medium text-text-primary">{selectedType.frequency}</p>
                        </div>
                      </div>

                      <div className="bg-bg-primary p-4 border border-border-subtle">
                        <h5 className="body-medium text-brand-primary mb-2">Did You Know?</h5>
                        <p className="body-small text-text-secondary">
                          {selectedType.type === 'Solar Flares' && 
                            "Solar flares can release the energy equivalent of billions of hydrogen bombs in just minutes!"
                          }
                          {selectedType.type === 'Coronal Mass Ejections (CME)' && 
                            "A single CME can contain up to 20 billion tons of plasma traveling at 2000 km/s!"
                          }
                          {selectedType.type === 'Geomagnetic Storms' && 
                            "The strongest geomagnetic storm on record (1859) caused telegraph wires to spark and catch fire!"
                          }
                          {selectedType.type === 'Solar Energetic Particles' && 
                            "These particles can reach Earth in just 15 minutes, much faster than the solar wind!"
                          }
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="impacts" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {impactCategories.map((category, index) => (
                  <Card key={index} className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary flex items-center gap-2">
                        {category.icon}
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {category.impacts.map((impact, i) => (
                          <li key={i} className="body-small text-text-secondary flex items-start gap-2">
                            <AlertTriangle size={12} className="text-brand-primary mt-1 flex-shrink-0" />
                            {impact}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* FAQ Section */}
              <Card className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <CardTitle className="heading-2 text-text-primary">Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="heading-3 text-text-primary">
                        How often do severe space weather events occur?
                      </AccordionTrigger>
                      <AccordionContent className="body-medium text-text-secondary">
                        Severe space weather events (G3 or higher geomagnetic storms) occur approximately 
                        25 times per year on average. However, this varies significantly with the 11-year 
                        solar cycle, with more events occurring during solar maximum periods.
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="item-2">
                      <AccordionTrigger className="heading-3 text-text-primary">
                        Can space weather affect my daily life?
                      </AccordionTrigger>
                      <AccordionContent className="body-medium text-text-secondary">
                        Yes! Space weather can affect GPS navigation accuracy, cause power grid fluctuations, 
                        disrupt satellite communications, and even impact credit card transactions. During 
                        severe events, you might notice GPS errors or communication disruptions.
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="item-3">
                      <AccordionTrigger className="heading-3 text-text-primary">
                        Is space weather dangerous to humans on Earth?
                      </AccordionTrigger>
                      <AccordionContent className="body-medium text-text-secondary">
                        For people on Earth's surface, space weather poses minimal direct health risks due to 
                        our atmosphere's protection. However, astronauts and airline crews/passengers on polar 
                        routes face increased radiation exposure during severe events.
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="item-4">
                      <AccordionTrigger className="heading-3 text-text-primary">
                        How far in advance can we predict space weather?
                      </AccordionTrigger>
                      <AccordionContent className="body-medium text-text-secondary">
                        Current prediction capabilities range from 15 minutes (for solar energetic particles) 
                        to 72 hours (for CME impacts). AI-powered systems like Cosmic Shield are working to 
                        extend this lead time and improve accuracy for better preparation.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="protection" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {protectionMethods.map((method, index) => (
                  <Card key={index} className="bg-bg-secondary border-border-subtle">
                    <CardHeader>
                      <CardTitle className="heading-3 text-text-primary flex items-center gap-3">
                        {method.icon}
                        {method.method}
                      </CardTitle>
                      <Badge 
                        className={`w-fit ${
                          method.effectiveness === 'Very High' ? 'bg-green-500 text-black' :
                          method.effectiveness === 'High' ? 'bg-blue-500 text-black' :
                          'bg-yellow-500 text-black'
                        }`}
                      >
                        {method.effectiveness} Effectiveness
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="body-medium text-text-secondary">{method.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* How Cosmic Shield Helps */}
              <Card className="bg-bg-secondary border-brand-primary border-2">
                <CardHeader>
                  <CardTitle className="heading-2 text-brand-primary flex items-center gap-2">
                    <Shield size={24} />
                    How Cosmic Shield Protects You
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="heading-3 text-text-primary mb-3">AI-Powered Predictions</h4>
                      <ul className="space-y-2">
                        <li className="body-medium text-text-secondary">89% accuracy in forecasting</li>
                        <li className="body-medium text-text-secondary">72-hour average lead time</li>
                        <li className="body-medium text-text-secondary">Real-time NOAA data integration</li>
                        <li className="body-medium text-text-secondary">Physics-based impact modeling</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="heading-3 text-text-primary mb-3">Alert Systems</h4>
                      <ul className="space-y-2">
                        <li className="body-medium text-text-secondary">Automated notifications</li>
                        <li className="body-medium text-text-secondary">Risk-level categorization</li>
                        <li className="body-medium text-text-secondary">Impact assessments</li>
                        <li className="body-medium text-text-secondary">Mitigation recommendations</li>
                      </ul>
                    </div>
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

export default Education;