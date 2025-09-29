import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle, Satellite, Users, TrendingUp, Shield, Zap, Globe } from 'lucide-react';
import { mockSpaceWeatherData } from '../mock';
import Spline from '@splinetool/react-spline';

const Home = () => {
  const { statistics, currentConditions } = mockSpaceWeatherData;

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      {/* Hero Section with Spline */}
      <section className="dark-full-container py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="display-huge">
                Protect Space Assets with 
                <span className="text-brand-primary"> AI-Powered</span> 
                Predictions
              </h1>
              <p className="body-large text-text-secondary max-w-2xl">
                Cosmic Shield harnesses advanced machine learning to predict space weather events, 
                protecting satellites, astronauts, and critical communications from solar storms and cosmic radiation.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dashboard" className="btn-primary dark-button-animate">
                View Live Dashboard <ArrowRight size={20} />
              </Link>
              <Link to="/education" className="btn-secondary">
                Learn About Space Weather
              </Link>
            </div>

            {/* Current Status */}
            <div className="bg-bg-secondary p-6 border border-border-subtle">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-brand-primary animate-pulse"></div>
                <span className="body-medium">Current Space Weather Status</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="body-muted">Solar Wind Speed</p>
                  <p className="heading-3 text-brand-primary">{currentConditions.solarWindSpeed} km/s</p>
                </div>
                <div>
                  <p className="body-muted">Risk Level</p>
                  <p className="heading-3">{currentConditions.riskLevel}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Spline 3D Animation */}
          <div className="relative flex justify-center">
            <div style={{ width: "700px", height: "700px", overflow: "visible", position: "relative" }}>
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="dark-full-container py-20 border-t border-border-subtle">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-medium mb-6">The Growing Space Weather Threat</h2>
            <p className="body-large text-text-secondary max-w-4xl mx-auto">
              As our dependence on space-based technology increases, so does our vulnerability to space weather events. 
              Solar flares and coronal mass ejections pose unprecedented risks to our interconnected world.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-bg-secondary p-8 border border-border-subtle dark-hover">
              <AlertTriangle className="w-12 h-12 text-brand-primary mb-4" />
              <h3 className="heading-2 mb-4">Satellite Vulnerability</h3>
              <p className="body-medium text-text-secondary mb-6">
                With over {statistics.satellites.total.toLocaleString()} active satellites, 
                a single major space weather event could disrupt global communications, GPS, and internet services.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Active Satellites</span>
                  <span className="body-small text-brand-primary">{statistics.satellites.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Growth Rate</span>
                  <span className="body-small text-brand-primary">{statistics.satellites.growthRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Economic Value</span>
                  <span className="body-small text-brand-primary">{statistics.satellites.economicValue}</span>
                </div>
              </div>
            </div>

            <div className="bg-bg-secondary p-8 border border-border-subtle dark-hover">
              <TrendingUp className="w-12 h-12 text-brand-primary mb-4" />
              <h3 className="heading-2 mb-4">Increasing Frequency</h3>
              <p className="body-medium text-text-secondary mb-6">
                Severe space weather events have increased by {statistics.spaceWeatherEvents.increaseTrend} over the last decade, 
                with {statistics.spaceWeatherEvents.severePerYear} major events occurring annually.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Severe Events/Year</span>
                  <span className="body-small text-brand-primary">{statistics.spaceWeatherEvents.severePerYear}</span>
                </div>
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Trend Increase</span>
                  <span className="body-small text-brand-primary">{statistics.spaceWeatherEvents.increaseTrend}</span>
                </div>
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">2022 Damages</span>
                  <span className="body-small text-brand-primary">{statistics.spaceWeatherEvents.costlyEvents}</span>
                </div>
              </div>
            </div>

            <div className="bg-bg-secondary p-8 border border-border-subtle dark-hover">
              <Users className="w-12 h-12 text-brand-primary mb-4" />
              <h3 className="heading-2 mb-4">Human Safety</h3>
              <p className="body-medium text-text-secondary mb-6">
                Astronauts on the International Space Station and future lunar missions face increased radiation exposure 
                during space weather events, requiring advanced prediction systems.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">ISS Crew Risk</span>
                  <span className="body-small text-brand-primary">Variable</span>
                </div>
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Aviation Routes</span>
                  <span className="body-small text-brand-primary">At Risk</span>
                </div>
                <div className="flex justify-between">
                  <span className="body-small text-text-muted">Future Missions</span>
                  <span className="body-small text-brand-primary">Critical Need</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="dark-full-container py-20 border-t border-border-subtle">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-medium mb-6">AI-Driven Space Weather Protection</h2>
            <p className="body-large text-text-secondary max-w-4xl mx-auto">
              Cosmic Shield combines historical NOAA data, machine learning algorithms, and real-time monitoring 
              to provide unprecedented accuracy in space weather prediction and impact assessment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-bg-secondary p-6 border border-border-subtle text-center dark-hover">
              <Shield className="w-16 h-16 text-brand-primary mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Predictive AI</h3>
              <p className="body-small text-text-secondary">
                Machine learning models trained on decades of NOAA space weather data
              </p>
            </div>

            <div className="bg-bg-secondary p-6 border border-border-subtle text-center dark-hover">
              <Zap className="w-16 h-16 text-brand-primary mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Real-time Monitoring</h3>
              <p className="body-small text-text-secondary">
                Live data feeds from solar wind monitors and magnetometers
              </p>
            </div>

            <div className="bg-bg-secondary p-6 border border-border-subtle text-center dark-hover">
              <Satellite className="w-16 h-16 text-brand-primary mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Impact Simulation</h3>
              <p className="body-small text-text-secondary">
                Physics-based models simulate effects on satellites and infrastructure
              </p>
            </div>

            <div className="bg-bg-secondary p-6 border border-border-subtle text-center dark-hover">
              <Globe className="w-16 h-16 text-brand-primary mx-auto mb-4" />
              <h3 className="heading-3 mb-3">Global Coverage</h3>
              <p className="body-small text-text-secondary">
                Worldwide monitoring and prediction capabilities for all stakeholders
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-bg-secondary p-8 border border-border-subtle inline-block">
              <h3 className="heading-2 mb-4 text-brand-primary">Prediction Accuracy</h3>
              <p className="display-large">{statistics.predictions.accuracy}</p>
              <p className="body-medium text-text-secondary">
                with {statistics.predictions.leadTime} average lead time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="dark-full-container py-20 border-t border-border-subtle">
        <div className="dark-content-container text-center">
          <h2 className="display-medium mb-6">Start Protecting Your Space Assets Today</h2>
          <p className="body-large text-text-secondary mb-8 max-w-2xl mx-auto">
            Join leading space agencies and satellite operators in using AI-powered space weather prediction 
            to safeguard critical infrastructure and human lives.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard" className="btn-primary dark-button-animate">
              Explore Live Dashboard <ArrowRight size={20} />
            </Link>
            <Link to="/team" className="btn-secondary">
              Meet Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;