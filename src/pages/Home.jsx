import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
  Award,
  Building2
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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                  2026 AI & Startup Competition
                </h1>

                <h2 className="text-2xl md:text-3xl text-slate-700 font-light mb-8">
                  Build what's next
                </h2>

                <Link to={createPageUrl('Register')}>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg mb-8">
                    Join Competition
                  </Button>
                </Link>

                <Card className="border border-slate-200 shadow-sm mb-6">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Who can participate</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-400">•</span>
                        <span>Teams must consist of 1-10 members</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-400">•</span>
                        <span>Participants must be 18 years of age or older</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-400">•</span>
                        <span>Teams from anywhere in the world are welcome</span>
                      </li>
                    </ul>
                    <Link to={createPageUrl('Rules')} className="text-blue-600 hover:underline text-sm mt-4 inline-block">
                      View full rules
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <Card className="border border-slate-200 shadow-sm sticky top-24">
                <CardContent className="p-6 space-y-6">
                  <div>
                    <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      {Math.ceil((new Date('2026-05-10') - new Date()) / (1000 * 60 * 60 * 24))} more days to deadline
                    </div>
                    <div className="mb-4">
                      <Link to={createPageUrl('Rules')} className="text-blue-600 hover:underline text-sm">
                        View schedule
                      </Link>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 mb-1">Deadline</div>
                      <div className="text-slate-600">May 10, 2026 @ 11:59pm CST</div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Online</span>
                      <span className="text-slate-600">Public</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-slate-900">TBD</div>
                        <div className="text-sm text-slate-600">in cash</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-slate-900">{stats[0].value}</div>
                        <div className="text-sm text-slate-600">participants</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-3">
                      <Building2 className="w-4 h-4" />
                      <span>DFW IT Association</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">Machine Learning/AI</Badge>
                      <Badge variant="outline" className="text-xs">Open Ended</Badge>
                      <Badge variant="outline" className="text-xs">Innovation</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-6 uppercase">
            Welcome to the 2026 DFW AI & Startup Competition
          </h2>
          <div className="prose prose-lg max-w-none text-slate-600">
            <p className="mb-4">
              The DFW IT Association is thrilled to invite you to the premier AI & Startup competition in the Dallas-Fort Worth region. 
              We are pushing the boundaries of what AI can do by bringing together innovators, entrepreneurs, and technologists 
              to showcase groundbreaking solutions that will shape the future.
            </p>
            <p className="mb-4">
              Whether you are a seasoned AI engineer or building your first startup, this is your invitation to compete and build the future. 
              We are looking for more than just another prototype. We want to see fun, creative, next-generation applications that 
              leverage AI to solve real problems.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Why Participate */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Why participate?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Be First:</h3>
              <p className="text-slate-600">Get hands-on experience competing in one of the region's most prestigious AI competitions.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Build Something New:</h3>
              <p className="text-slate-600">This challenge is strictly for new applications. It's a level playing field for everyone.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Win Big:</h3>
              <p className="text-slate-600">We have a prize pool to be announced + mentorship opportunities and investor connections.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Requirements Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Requirements</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">What to Build</h3>
              <p className="text-slate-600 mb-4">
                The prompt is simple: <strong>Build a NEW AI-powered application or startup solution.</strong> There are no category restrictions. 
                Build a game, a productivity tool, a scientific analyzer, or an innovative service. If it uses AI to do something cool, we want to see it!
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">What to Submit</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Project Description</strong> - A brief write-up (~200 words) detailing your AI solution and how it works.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Demo or Prototype</strong> - A working demo, video, or interactive prototype showcasing your solution.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Presentation</strong> - A ~3-minute demonstration explaining your project's impact and innovation.</span>
                </li>
              </ul>
              <p className="text-sm text-slate-500 mt-4">
                See full <Link to={createPageUrl('Rules')} className="text-blue-600 hover:underline">rules</Link> for details.
              </p>
            </div>
          </div>
        </motion.div>
      </section>



      {/* Judging Criteria Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Judging Criteria</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Technical Execution | 40%</h3>
                <p className="text-slate-600 text-sm">
                  Does the project demonstrate quality application development? Is the implementation well-executed and functional?
                </p>
              </CardContent>
            </Card>

            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Innovation / Wow Factor | 30%</h3>
                <p className="text-slate-600 text-sm">
                  How novel and original is the idea? Does it address a significant problem or create a unique solution?
                </p>
              </CardContent>
            </Card>

            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Potential Impact | 20%</h3>
                <p className="text-slate-600 text-sm">
                  How big of an impact could the project have? How useful is it to a broad market of users?
                </p>
              </CardContent>
            </Card>

            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Presentation / Demo | 10%</h3>
                <p className="text-slate-600 text-sm">
                  Is the problem clearly defined and the solution effectively presented through a demo?
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Questions?</h2>
          <p className="text-slate-600 mb-6">
            Contact the competition organizers at{' '}
            <a href="mailto:info@dfwit.org" className="text-blue-600 hover:underline">
              info@dfwit.org
            </a>
          </p>
          <Link to={createPageUrl('Register')}>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg">
              Join Competition
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}