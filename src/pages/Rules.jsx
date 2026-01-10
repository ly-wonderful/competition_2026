import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import {
  Shield,
  Users,
  Calendar,
  Award,
  FileText,
  AlertCircle,
  CheckCircle,
  Scale,
  Globe,
  Clock,
  Gavel,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from '@/components/ui/button';

export default function Rules() {
  const sections = [
    {
      icon: Users,
      title: 'Eligibility Requirements',
      items: [
        'Teams must consist of 1-10 members',
        'Participants must be 18 years of age or older',
        'Teams can include students, professionals, or a mix of both',
        'Each individual can only be part of one competing team',
        'Teams from anywhere in the world are welcome to participate',
        'At least one team member must be able to attend the final Demo Day in Dallas-Fort Worth'
      ]
    },
    {
      icon: FileText,
      title: 'Project Requirements',
      items: [
        'Projects must incorporate artificial intelligence or machine learning technologies',
        'Projects must be original work created by the team members',
        'Use of open-source libraries and frameworks is permitted with proper attribution',
        'Pre-existing projects are allowed if significant new development occurs during the competition',
        'Projects must not infringe on any intellectual property rights',
        'Working prototype or demo is required for the final presentation'
      ]
    },
    {
      icon: Calendar,
      title: 'Important Dates & Timeline',
      items: [
        'Registration Opens: January 15, 2026',
        'Registration Deadline: March 31, 2026 at 11:59 PM CST',
        'Finalist Announcement: April 15, 2026',
        'Grand Finals & Demo Day: May 10, 2026 in Dallas-Fort Worth, TX',
        'All submissions must be received before the deadline',
        'Late registrations will not be accepted under any circumstances'
      ]
    },
    {
      icon: Award,
      title: 'Judging Criteria',
      items: [
        'Innovation & Originality (25%): Uniqueness of the AI solution',
        'Technical Excellence (25%): Quality of implementation and use of AI technologies',
        'Business Potential (20%): Market viability and scalability',
        'Impact & Value (15%): Potential to solve real-world problems',
        'Presentation Quality (15%): Clarity and effectiveness of the demo',
        'Judges\' decisions are final and binding'
      ]
    },
    {
      icon: Shield,
      title: 'Intellectual Property',
      items: [
        'Teams retain full ownership of their intellectual property',
        'DFW IT Association may use project descriptions and images for promotional purposes',
        'Teams grant permission for their project to be showcased at the event',
        'Confidential information shared during judging will be kept private',
        'Teams are responsible for protecting their own trade secrets'
      ]
    },
    {
      icon: Scale,
      title: 'Code of Conduct',
      items: [
        'All participants must behave professionally and respectfully',
        'Harassment of any kind will not be tolerated',
        'Teams must not sabotage or interfere with other teams\' work',
        'Plagiarism or cheating will result in immediate disqualification',
        'All communication must be honest and transparent',
        'Violation of these rules may result in disqualification without refund'
      ]
    }
  ];

  const prizes = [
    { place: '1st Place', amount: '$25,000', color: 'from-yellow-400 to-amber-500' },
    { place: '2nd Place', amount: '$15,000', color: 'from-slate-300 to-slate-400' },
    { place: '3rd Place', amount: '$10,000', color: 'from-amber-600 to-amber-700' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-8 md:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 mb-6">
            <Gavel className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Rules & Terms
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Please read these rules carefully before registering for the 2026 DFW AI & Startup Competition
          </p>
        </motion.div>

        {/* Prize Pool */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Award className="w-6 h-6" />
                <h2 className="text-2xl font-bold">Prize Pool: $50,000</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {prizes.map((prize, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                  >
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r ${prize.color} flex items-center justify-center`}>
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-lg font-semibold">{prize.place}</div>
                    <div className="text-3xl font-bold mt-1">{prize.amount}</div>
                  </div>
                ))}
              </div>
              <p className="text-center text-indigo-100 mt-6 text-sm">
                Plus additional prizes including mentorship opportunities, cloud credits, and investor meetings
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rules Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 2) }}
            >
              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Card className="border-0 shadow-sm bg-amber-50 border-l-4 border-l-amber-400">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-amber-500 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-800 mb-2">Important Notice</h3>
                  <p className="text-amber-700 text-sm">
                    <a 
                      href="https://dfwit.org/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-medium hover:underline"
                    >
                      DFW IT Association
                    </a>
                    {' '}reserves the right to modify these rules at any time. 
                    Participants will be notified of any changes via email. By registering, 
                    you acknowledge that you have read, understood, and agree to comply with 
                    all rules and regulations of the competition.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact & Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Questions or Concerns?</h3>
                  <p className="text-slate-600 text-sm mb-4">
                    If you have any questions about the rules or need clarification, 
                    please don't hesitate to reach out to our team. We're here to help!
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Globe className="w-4 h-4" />
                      <span>info@dfwit.org</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span>Response within 24-48 hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-slate-600 mb-4">Ready to compete?</p>
          <Link to={createPageUrl('Register')}>
            <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-6 text-lg rounded-xl shadow-lg shadow-indigo-500/25">
              Register Your Team Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}