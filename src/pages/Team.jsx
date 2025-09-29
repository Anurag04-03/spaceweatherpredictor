import React from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Linkedin, Mail, Github } from 'lucide-react';
import { mockSpaceWeatherData } from '../mock';

const Team = () => {
  const { teamMembers } = mockSpaceWeatherData;

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      <div className="dark-full-container py-8">
        <div className="dark-content-container">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="display-medium mb-6">Meet Our Team</h1>
            <p className="body-large text-text-secondary max-w-3xl mx-auto">
              The brilliant minds behind Cosmic Shield, combining expertise in astrophysics, 
              machine learning, and software engineering to protect our space-dependent world.
            </p>
          </div>

          {/* Team Members */}
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="bg-bg-secondary border-border-subtle dark-hover">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-48 h-48 rounded-lg object-cover mx-auto mb-6"
                      onError={(e) => {
                        e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`;
                      }}
                    />
                    <h2 className="heading-2 text-brand-primary mb-2">{member.name}</h2>
                    <h3 className="heading-3 text-text-primary mb-4">{member.role}</h3>
                    <p className="body-medium text-text-secondary">{member.bio}</p>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mb-6">
                    <h4 className="body-medium text-text-primary mb-3">Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="border-brand-primary text-brand-primary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Contact Links */}
                  <div className="flex justify-center gap-4">
                    <button className="btn-secondary p-3 flex items-center justify-center w-12 h-12">
                      <Linkedin size={20} />
                    </button>
                    <button className="btn-secondary p-3 flex items-center justify-center w-12 h-12">
                      <Mail size={20} />
                    </button>
                    <button className="btn-secondary p-3 flex items-center justify-center w-12 h-12">
                      <Github size={20} />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mission Statement */}
          <Card className="mt-16 bg-bg-secondary border-brand-primary border-2">
            <CardHeader>
              <h2 className="heading-2 text-brand-primary text-center">Our Mission</h2>
            </CardHeader>
            <CardContent className="text-center">
              <p className="body-large text-text-secondary max-w-4xl mx-auto">
                We are dedicated to advancing space weather prediction through cutting-edge artificial intelligence 
                and machine learning technologies. Our goal is to protect critical space infrastructure, ensure human 
                safety in space exploration, and safeguard the technology-dependent society we live in today.
              </p>
            </CardContent>
          </Card>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-bg-secondary border-border-subtle text-center">
              <CardContent className="p-6">
                <h3 className="heading-3 text-brand-primary mb-4">Innovation</h3>
                <p className="body-medium text-text-secondary">
                  Pushing the boundaries of AI and space science to create unprecedented prediction capabilities.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-bg-secondary border-border-subtle text-center">
              <CardContent className="p-6">
                <h3 className="heading-3 text-brand-primary mb-4">Accuracy</h3>
                <p className="body-medium text-text-secondary">
                  Delivering 89% prediction accuracy with continuous improvement through advanced algorithms.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-bg-secondary border-border-subtle text-center">
              <CardContent className="p-6">
                <h3 className="heading-3 text-brand-primary mb-4">Protection</h3>
                <p className="body-medium text-text-secondary">
                  Safeguarding billions of dollars in space assets and protecting human lives in space.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact CTA */}
          <div className="text-center mt-16">
            <h2 className="heading-2 text-text-primary mb-6">Join Our Mission</h2>
            <p className="body-large text-text-secondary mb-8 max-w-2xl mx-auto">
              Interested in collaborating or learning more about our work? 
              We're always looking for passionate individuals to join our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Contact Us
              </button>
              <button className="btn-secondary">
                View Open Positions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;