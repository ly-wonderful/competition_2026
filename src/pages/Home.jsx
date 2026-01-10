import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Trophy, 
  Users, 
  Lightbulb, 
  Rocket,
  Brain,
  Sparkles,
  Target,
  Award
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Trophy,
      title: '$$$ in Prizes',
      description: 'Cash prizes, mentorship opportunities, and investor connections await the winners.'
    },
    {
      icon: Users,
      title: 'Network with Industry Leaders',
      description: 'Connect with AI experts, venture capitalists, and tech executives from top companies.'
    },
    {
      icon: Lightbulb,
      title: 'Showcase Your Innovation',
      description: 'Present your AI solution to a panel of distinguished judges and potential investors.'
    },
    {
      icon: Rocket,
      title: 'Launch Your Startup',
      description: 'Get the resources and exposure you need to take your startup to the next level.'
    }
  ];

  const timeline = [
    { date: 'January 15, 2026', event: 'Registration Opens' },
    { date: 'March 31, 2026', event: 'Registration Closes' },
    { date: 'April 15, 2026', event: 'Finalist Announcement' },
    { date: 'May 10, 2026', event: 'Grand Finals & Demo Day' }
  ];

  const stats = [
    { value: '200+', label: 'Teams Expected' },
    { value: '$$$', label: 'Prize Pool' },
    { value: '50+', label: 'Industry Mentors' },
    { value: '30+', label: 'Partner Companies' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm mb-8">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>2026 Competition Now Open</span>
            </div>
            
            <div className="mb-8 flex justify-center">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69628e0c22535784abf9189a/ce36f129a_ChatGPTImageJan10202611_49_00AM.png" 
                alt="DFW AI & Startup Competition"
                className="w-full max-w-2xl h-auto"
              />
            </div>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
              Join the premier AI innovation event in Texas. Showcase your groundbreaking solutions, 
              compete for amazing prizes, and connect with industry leaders.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={createPageUrl('Register')}>
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-indigo-500/25">
                  Register Your Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl('Rules')}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                  View Rules
                </Button>
              </Link>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>May 10, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Dallas-Fort Worth, Texas</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-12 z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white shadow-xl shadow-slate-200/50 border-0 rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-2 md:grid-cols-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`p-6 md:p-8 text-center ${
                      index !== stats.length - 1 ? 'border-r border-slate-100' : ''
                    }`}
                  >
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-4">
              About the Competition
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Where Innovation Meets Opportunity
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              The DFW AI & Startup Competition, hosted by the{' '}
              <a 
                href="https://dfwit.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700 font-medium underline"
              >
                DFW IT Association
              </a>
              , is the region's flagship event for artificial intelligence innovation. We bring together the brightest 
              minds from universities, startups, and enterprises to showcase groundbreaking AI solutions.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Whether you're developing machine learning models, computer vision systems, NLP applications, 
              or generative AI tools, this is your platform to shine and connect with investors, mentors, 
              and industry leaders.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 border-2 border-white"
                  />
                ))}
              </div>
              <span className="text-slate-600 text-sm">Join 200+ teams already registered</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-100 p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.1),transparent)]" />
              <div className="relative h-full flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4">
                  {[Brain, Target, Lightbulb, Award].map((Icon, i) => (
                    <div
                      key={i}
                      className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white shadow-lg flex items-center justify-center"
                    >
                      <Icon className="w-10 h-10 md:w-14 md:h-14 text-indigo-600" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-4">
              Why Participate
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Unlock Your Potential
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              More than just a competition — it's a launchpad for your AI innovation journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full bg-white border-0 shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Important Dates
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Competition Timeline
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-indigo-200" />
          
          <div className="grid md:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="hidden md:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <Card className="mt-8 bg-white border-0 shadow-sm rounded-xl">
                  <CardContent className="p-5 text-center">
                    <div className="text-indigo-600 font-semibold text-sm mb-1">
                      {item.date}
                    </div>
                    <div className="text-slate-900 font-medium">
                      {item.event}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-indigo-600 to-violet-600 border-0 rounded-3xl overflow-hidden">
            <CardContent className="p-8 md:p-12 lg:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Showcase Your Innovation?
              </h2>
              <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-8">
                Don't miss your chance to be part of the DFW AI revolution. Register your team today 
                and compete for amazing prizes.
              </p>
              <Link to={createPageUrl('Register')}>
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg rounded-xl shadow-lg">
                  Register Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}