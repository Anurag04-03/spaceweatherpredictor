import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { 
  CheckCircle, 
  Clock, 
  Calendar,
  Target,
  Rocket,
  Globe,
  Brain,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Satellite
} from 'lucide-react';
import { mockSpaceWeatherData } from '../mock';

const Roadmap = () => {
  const { roadmapPhases } = mockSpaceWeatherData;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'In Progress':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'Planned':
        return <Calendar className="w-5 h-5 text-blue-400" />;
      case 'Future':
        return <Target className="w-5 h-5 text-text-muted" />;
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      default:
        return <Clock className="w-5 h-5 text-text-muted" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress':
        return 'bg-yellow-500 text-black';
      case 'Planned':
        return 'bg-blue-500 text-black';
      case 'Future':
        return 'bg-gray-500 text-white';
      case 'Completed':
        return 'bg-green-500 text-black';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getProgressValue = (status) => {
    switch (status) {
      case 'In Progress':
        return 60;
      case 'Planned':
        return 20;
      case 'Future':
        return 0;
      case 'Completed':
        return 100;
      default:
        return 0;
    }
  };

  const phaseIcons = [
    <Rocket className="w-8 h-8 text-brand-primary" />,
    <Zap className="w-8 h-8 text-brand-primary" />,
    <Brain className="w-8 h-8 text-brand-primary" />,
    <Globe className="w-8 h-8 text-brand-primary" />
  ];

  const milestones = [
    {
      year: "2024",
      title: "Foundation",
      description: "Project inception and initial research",
      achievements: ["Team formation", "Initial funding secured", "Technology stack selected"]
    },
    {
      year: "2025", 
      title: "Development",
      description: "Core platform development and testing",
      achievements: ["MVP launch", "NOAA data integration", "Initial AI models trained"]
    },
    {
      year: "2026",
      title: "Enhancement",
      description: "Advanced AI capabilities and global expansion",
      achievements: ["Advanced ML models", "Real-time processing", "Global partnerships"]
    },
    {
      year: "2027+",
      title: "Leadership",
      description: "Industry standard for space weather prediction",
      achievements: ["Market leadership", "Global deployment", "Next-gen features"]
    }
  ];

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      <div className="dark-full-container py-8">
        <div className="dark-content-container">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="display-medium mb-6">Development Roadmap</h1>
            <p className="body-large text-text-secondary max-w-3xl mx-auto">
              Our strategic journey from concept to global deployment. See how we're building the future 
              of space weather prediction through iterative development and continuous innovation.
            </p>
          </div>

          {/* Current Status Overview */}
          <Card className="mb-12 bg-bg-secondary border-brand-primary border-2">
            <CardHeader>
              <CardTitle className="heading-2 text-brand-primary flex items-center gap-2">
                <TrendingUp />
                Project Status Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="heading-1 text-brand-primary">Phase 1</div>
                  <div className="body-medium text-text-secondary">Current Phase</div>
                  <Progress value={60} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="heading-1 text-text-primary">89%</div>
                  <div className="body-medium text-text-secondary">Prediction Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="heading-1 text-text-primary">24/7</div>
                  <div className="body-medium text-text-secondary">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="heading-1 text-text-primary">72hr</div>
                  <div className="body-medium text-text-secondary">Lead Time</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Development Phases */}
          <div className="space-y-8 mb-16">
            <h2 className="heading-2 text-text-primary text-center mb-8">Development Phases</h2>
            
            {roadmapPhases.map((phase, index) => (
              <Card key={index} className="bg-bg-secondary border-border-subtle">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {phaseIcons[index]}
                      <div>
                        <CardTitle className="heading-2 text-text-primary">{phase.phase}</CardTitle>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="body-medium text-text-secondary">{phase.timeline}</span>
                          {getStatusIcon(phase.status)}
                          <Badge className={getStatusColor(phase.status)}>
                            {phase.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right min-w-24">
                      <div className="body-small text-text-muted mb-2">Progress</div>
                      <Progress value={getProgressValue(phase.status)} className="w-24" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="heading-3 text-text-primary mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        {phase.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="body-medium text-text-secondary flex items-start gap-2">
                            <CheckCircle size={16} className="text-brand-primary mt-1 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="heading-3 text-text-primary mb-3">Expected Impact</h4>
                      <div className="space-y-3">
                        {index === 0 && (
                          <div className="flex items-center gap-2">
                            <Shield size={16} className="text-brand-primary" />
                            <span className="body-medium text-text-secondary">Foundation for accurate predictions</span>
                          </div>
                        )}
                        {index === 1 && (
                          <div className="flex items-center gap-2">
                            <Satellite size={16} className="text-brand-primary" />
                            <span className="body-medium text-text-secondary">Real-time space weather monitoring</span>
                          </div>
                        )}
                        {index === 2 && (
                          <div className="flex items-center gap-2">
                            <Brain size={16} className="text-brand-primary" />
                            <span className="body-medium text-text-secondary">Advanced AI-driven insights</span>
                          </div>
                        )}
                        {index === 3 && (
                          <div className="flex items-center gap-2">
                            <Globe size={16} className="text-brand-primary" />
                            <span className="body-medium text-text-secondary">Worldwide protection coverage</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timeline Milestones */}
          <div className="mb-16">
            <h2 className="heading-2 text-text-primary text-center mb-8">Historical Milestones & Future Goals</h2>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-0.5 w-0.5 bg-brand-primary h-full"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <Card className="bg-bg-secondary border-border-subtle">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="text-2xl font-bold text-brand-primary">{milestone.year}</div>
                            <Badge variant="outline" className="border-brand-primary text-brand-primary">
                              {milestone.title}
                            </Badge>
                          </div>
                          <p className="body-medium text-text-secondary mb-4">{milestone.description}</p>
                          <ul className="space-y-1">
                            {milestone.achievements.map((achievement, achIndex) => (
                              <li key={achIndex} className="body-small text-text-muted flex items-center gap-2">
                                <CheckCircle size={12} className="text-brand-primary" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                    
                    {/* Timeline dot */}
                    <div className="w-2/12 flex justify-center">
                      <div className="w-4 h-4 bg-brand-primary rounded-full border-4 border-bg-primary"></div>
                    </div>
                    
                    <div className="w-5/12"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technology Stack Evolution */}
          <Card className="mb-12 bg-bg-secondary border-border-subtle">
            <CardHeader>
              <CardTitle className="heading-2 text-text-primary">Technology Evolution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="heading-3 text-brand-primary mb-4">Current Stack</h4>
                  <ul className="space-y-2">
                    <li className="body-medium text-text-secondary">React + FastAPI</li>
                    <li className="body-medium text-text-secondary">MongoDB Database</li>
                    <li className="body-medium text-text-secondary">OpenAI GPT Models</li>
                    <li className="body-medium text-text-secondary">NOAA Data Integration</li>
                  </ul>
                </div>
                <div>
                  <h4 className="heading-3 text-brand-primary mb-4">Phase 2 Additions</h4>
                  <ul className="space-y-2">
                    <li className="body-medium text-text-secondary">Real-time streaming</li>
                    <li className="body-medium text-text-secondary">Advanced ML pipelines</li>
                    <li className="body-medium text-text-secondary">Mobile applications</li>
                    <li className="body-medium text-text-secondary">API ecosystem</li>
                  </ul>
                </div>
                <div>
                  <h4 className="heading-3 text-brand-primary mb-4">Future Technologies</h4>
                  <ul className="space-y-2">
                    <li className="body-medium text-text-secondary">Quantum computing</li>
                    <li className="body-medium text-text-secondary">Edge AI processing</li>
                    <li className="body-medium text-text-secondary">Blockchain verification</li>
                    <li className="body-medium text-text-secondary">IoT sensor networks</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center">
            <h2 className="heading-2 text-text-primary mb-6">Be Part of Our Journey</h2>
            <p className="body-large text-text-secondary mb-8 max-w-2xl mx-auto">
              Join us as we revolutionize space weather prediction and protect our technological future. 
              Together, we can build a safer, more resilient space-dependent world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary flex items-center gap-2">
                <Users size={16} />
                Join Our Community
              </button>
              <button className="btn-secondary flex items-center gap-2">
                <Rocket size={16} />
                Follow Our Progress
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;