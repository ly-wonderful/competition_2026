import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from '@/components/ui/carousel';
import { motion } from 'framer-motion';
import { Building2, Mail } from 'lucide-react';

export default function Sponsors() {
  const buildLogoDataUri = (label) => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eef2ff" />
            <stop offset="100%" stop-color="#e9d5ff" />
          </linearGradient>
        </defs>
        <rect width="320" height="160" rx="18" fill="url(#bg)" />
        <rect x="16" y="16" width="288" height="128" rx="14" fill="#ffffff" stroke="#e2e8f0" />
        <text x="160" y="90" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#4f46e5" font-weight="700">${label}</text>
      </svg>
    `;

    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  const sponsorTiers = [
    {
      name: 'Platinum',
      accent: 'from-slate-200 to-slate-400',
      logos: ['Nova AI', 'Vertex Labs', 'Orion Systems', 'Apex Robotics']
    },
    {
      name: 'Gold',
      accent: 'from-amber-100 to-yellow-200',
      logos: ['Golden Path', 'Sunrise Tech', 'Yellowbox', 'Brightline']
    },
    {
      name: 'Silver',
      accent: 'from-slate-100 to-slate-300',
      logos: ['Silverline', 'Cloudrail', 'Vector Forge', 'Northwind']
    },
    {
      name: 'Bronze',
      accent: 'from-orange-100 to-amber-200',
      logos: ['Bronze Gate', 'Canyon AI', 'Copperfield', 'Trailblaze']
    },
    {
      name: 'Community',
      accent: 'from-indigo-50 to-violet-100',
      logos: ['DFW Innovators', 'Local Makers', 'Startup Circle', 'Community Labs']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Sponsors By Tier */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Sponsors By Tier
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Explore the organizations supporting the competition across every level.
            </p>
          </motion.div>

          <div className="space-y-12">
            {sponsorTiers.map((tier) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className={`rounded-2xl bg-gradient-to-r ${tier.accent} p-6 md:p-8 shadow-sm`}>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <h3 className="text-2xl font-semibold text-slate-900">
                      {tier.name} Sponsors
                    </h3>
                    <Badge className="bg-white/70 text-slate-700 border-white/40">
                      {tier.logos.length} partners
                    </Badge>
                  </div>

                  <Carousel
                    opts={{ align: 'start', loop: true }}
                    className="relative"
                  >
                    <CarouselContent>
                      {tier.logos.map((logo) => (
                        <CarouselItem key={logo} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                          <div className="p-3">
                            <div className="h-28 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                              <img
                                src={buildLogoDataUri(logo)}
                                alt={`${logo} logo`}
                                className="h-16 w-auto object-contain"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="-left-6 md:-left-10" />
                    <CarouselNext className="-right-6 md:-right-10" />
                  </Carousel>
                </div>
              </motion.div>
            ))}
          </div>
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