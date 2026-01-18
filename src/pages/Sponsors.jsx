import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import {
  Building2,
  Users,
  Trophy,
  Target,
  Sparkles,
  Globe,
  Megaphone,
  TrendingUp,
  Star,
  Award,
  Handshake,
  Rocket,
  Heart,
  Mail,
  CheckCircle2
} from 'lucide-react';

export default function Sponsors() {
  const benefits = [
    {
      icon: Megaphone,
      title: 'Brand Visibility',
      description: 'Showcase your brand to 200+ innovative teams and 1000+ tech professionals across the DFW region.'
    },
    {
      icon: Users,
      title: 'Talent Pipeline',
      description: 'Connect directly with top AI and startup talent for recruitment and partnership opportunities.'
    },
    {
      icon: Rocket,
      title: 'Innovation Access',
      description: 'Get first look at cutting-edge AI solutions and potential investment opportunities.'
    },
    {
      icon: Handshake,
      title: 'Community Leadership',
      description: 'Position your organization as a leader in supporting innovation and tech education.'
    },
    {
      icon: Target,
      title: 'Targeted Marketing',
      description: 'Reach a highly engaged audience of entrepreneurs, developers, and decision-makers.'
    },
    {
      icon: TrendingUp,
      title: 'ROI & Impact',
      description: 'Measurable impact through direct engagement, social media reach, and post-event analytics.'
    }
  ];

  const tiers = [
    {
      name: 'Platinum',
      gradient: 'from-slate-300 to-slate-500',
      borderColor: 'border-slate-400',
      icon: Star,
      investment: 'Contact Us',
      features: [
        'Logo on all marketing materials',
        'Prime booth location at Demo Day',
        'Speaking opportunity at the event',
        'Social media promotion (20+ posts)',
        'Access to all participant resumes',
        'VIP tickets to Demo Day (10)',
        'Company profile in event program',
        'Recognition during awards ceremony',
        'Post-event participant database'
      ]
    },
    {
      name: 'Gold',
      gradient: 'from-yellow-400 to-amber-500',
      borderColor: 'border-yellow-400',
      icon: Award,
      investment: 'Contact Us',
      features: [
        'Logo on event website & materials',
        'Booth at Demo Day',
        'Social media promotion (10+ posts)',
        'Access to participant resumes',
        'VIP tickets to Demo Day (6)',
        'Company profile in event program',
        'Recognition during awards ceremony'
      ]
    },
    {
      name: 'Silver',
      gradient: 'from-slate-200 to-slate-400',
      borderColor: 'border-slate-300',
      icon: Trophy,
      investment: 'Contact Us',
      features: [
        'Logo on event website',
        'Social media recognition (5+ posts)',
        'Access to participant resumes',
        'VIP tickets to Demo Day (4)',
        'Company listing in event program'
      ]
    }
  ];

  const stats = [
    { value: '200+', label: 'Expected Teams' },
    { value: '1000+', label: 'Tech Professionals' },
    { value: '50K+', label: 'Social Media Reach' },
    { value: '30+', label: 'Partner Organizations' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-block mb-6">
              <Badge className="bg-white/20 text-white border-white/40 text-lg px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2 inline" />
                Partnership Opportunities
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Sponsor the Future of AI Innovation
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 mb-8 max-w-3xl mx-auto">
              Join us in empowering the next generation of AI entrepreneurs and showcase your commitment to innovation in the Dallas-Fort Worth tech ecosystem.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:sponsorship@dfwit.org">
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg rounded-xl">
                  <Mail className="w-5 h-5 mr-2" />
                  Become a Sponsor
                </Button>
              </a>
              <a href="#packages">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                  View Packages
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-indigo-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Sponsor the Competition?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Align your brand with innovation and gain access to the brightest minds in AI and technology.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-600">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section id="packages" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Sponsorship Packages
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the package that best fits your organization's goals and budget.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {tiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className={`border-2 ${tier.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 h-full`}>
                  <CardHeader className={`bg-gradient-to-r ${tier.gradient} text-white rounded-t-xl`}>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                      <tier.icon className="w-8 h-8" />
                    </div>
                    <div className="text-3xl font-bold">{tier.investment}</div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="space-y-3">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="mailto:sponsorship@dfwit.org">
                      <Button className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700">
                        Get Started
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Card className="border-0 shadow-sm bg-gradient-to-r from-indigo-50 to-violet-50">
              <CardContent className="p-8">
                <Heart className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Custom Sponsorship Opportunities
                </h3>
                <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                  Need a tailored package? We're happy to work with you to create a custom sponsorship that aligns with your specific goals and budget.
                </p>
                <a href="mailto:sponsorship@dfwit.org">
                  <Button variant="outline" size="lg" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                    Contact Us for Custom Options
                  </Button>
                </a>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Building2 className="w-16 h-16 text-indigo-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Ready to Make an Impact?
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Join industry leaders in supporting the next generation of AI innovation. Contact our sponsorship team today to learn more about partnership opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:sponsorship@dfwit.org">
                <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 px-8 py-6 text-lg rounded-xl">
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Sponsorship Team
                </Button>
              </a>
              <a href="mailto:sponsorship@dfwit.org?subject=Sponsorship Package Request">
                <Button size="lg" variant="outline" className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg rounded-xl">
                  Request Package Info
                </Button>
              </a>
            </div>
            <div className="mt-8 text-slate-600">
              <p className="font-medium">Contact Information</p>
              <p>Email: <a href="mailto:sponsorship@dfwit.org" className="text-indigo-600 hover:underline">sponsorship@dfwit.org</a></p>
              <p>General Inquiries: <a href="mailto:info@dfwit.org" className="text-indigo-600 hover:underline">info@dfwit.org</a></p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}