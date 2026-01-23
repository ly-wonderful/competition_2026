import React from 'react';
import { apiClient } from '@/api/apiClient';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';
import {
  Users,
  Building2,
  Brain,
  Code2,
  Trophy,
  Briefcase,
  GraduationCap,
  Rocket,
  User
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const specialtyLabels = {
  machine_learning: 'Machine Learning',
  computer_vision: 'Computer Vision',
  nlp: 'Natural Language Processing',
  robotics: 'Robotics',
  generative_ai: 'Generative AI',
  data_science: 'Data Science',
  other: 'Other'
};

const orgTypeLabels = {
  startup: 'Startup',
  university: 'University',
  corporate: 'Corporate',
  independent: 'Independent'
};

const orgTypeIcons = {
  startup: Rocket,
  university: GraduationCap,
  corporate: Briefcase,
  independent: User
};

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#f97316'];

export default function Participants() {
  const { data: participants = [], isLoading } = useQuery({
    queryKey: ['participants'],
    queryFn: () => apiClient.entities.Participant.list('-created_date'),
  });

  // Calculate statistics
  const stats = React.useMemo(() => {
    if (!participants.length) return null;

    const totalTeams = participants.length;
    const totalMembers = participants.reduce((sum, p) => sum + (p.team_size || 1), 0);
    
    // Specialty distribution
    const specialtyCount = {};
    participants.forEach(p => {
      if (p.specialty) {
        specialtyCount[p.specialty] = (specialtyCount[p.specialty] || 0) + 1;
      }
    });
    const specialtyData = Object.entries(specialtyCount).map(([key, value]) => ({
      name: specialtyLabels[key] || key,
      value,
      key
    })).sort((a, b) => b.value - a.value);

    // Organization type distribution
    const orgTypeCount = {};
    participants.forEach(p => {
      if (p.organization_type) {
        orgTypeCount[p.organization_type] = (orgTypeCount[p.organization_type] || 0) + 1;
      }
    });
    const orgTypeData = Object.entries(orgTypeCount).map(([key, value]) => ({
      name: orgTypeLabels[key] || key,
      value,
      key
    })).sort((a, b) => b.value - a.value);

    // Top skills
    const skillCount = {};
    participants.forEach(p => {
      (p.skills || []).forEach(skill => {
        skillCount[skill] = (skillCount[skill] || 0) + 1;
      });
    });
    const topSkills = Object.entries(skillCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    return { totalTeams, totalMembers, specialtyData, orgTypeData, topSkills };
  }, [participants]);

  const StatCard = ({ icon: Icon, label, value, gradient }) => (
    <Card className="border-0 shadow-sm hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl ${gradient} flex items-center justify-center`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500">{label}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-8 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-5 w-96 mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[1, 2, 3].map(i => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-8 md:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Registered Participants
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Meet the innovative teams competing in the 2026 DFW AI & Startup Competition
          </p>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <StatCard
              icon={Trophy}
              label="Registered Teams"
              value={stats.totalTeams}
              gradient="bg-gradient-to-br from-indigo-500 to-violet-500"
            />
            <StatCard
              icon={Users}
              label="Total Participants"
              value={stats.totalMembers}
              gradient="bg-gradient-to-br from-violet-500 to-purple-500"
            />
            <StatCard
              icon={Code2}
              label="Unique Skills"
              value={Object.keys(stats.topSkills.reduce((acc, s) => ({ ...acc, [s.name]: true }), {})).length}
              gradient="bg-gradient-to-br from-purple-500 to-pink-500"
            />
          </motion.div>
        )}

        {/* Charts Section */}
        {stats && stats.totalTeams > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid lg:grid-cols-3 gap-6 mb-12"
          >
            {/* Specialty Distribution */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-indigo-600" />
                  AI Specialties
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stats.specialtyData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {stats.specialtyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, name) => [`${value} teams`, name]}
                        contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Organization Types */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-violet-600" />
                  Organization Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stats.orgTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {stats.orgTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[(index + 3) % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, name) => [`${value} teams`, name]}
                        contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Top Skills */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-purple-600" />
                  Top Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.topSkills} layout="vertical" margin={{ left: 0, right: 20 }}>
                      <XAxis type="number" hide />
                      <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
                      <Tooltip
                        formatter={(value) => [`${value} teams`]}
                        contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="count" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Participants List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600" />
                All Registered Teams ({participants.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {participants.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No teams registered yet</h3>
                  <p className="text-slate-500">Be the first to register for the competition!</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {participants.map((participant, index) => {
                    const OrgIcon = orgTypeIcons[participant.organization_type] || Building2;
                    return (
                      <motion.div
                        key={participant.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * (index % 9) }}
                      >
                        <div className="bg-white border border-slate-100 rounded-xl p-5 hover:shadow-md transition-all duration-300">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-slate-900">{participant.team_name}</h3>
                              <div className="flex items-center gap-1.5 text-sm text-slate-500">
                                <OrgIcon className="w-3.5 h-3.5" />
                                <span>{participant.organization || 'Independent'}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full text-xs text-slate-600">
                              <Users className="w-3 h-3" />
                              {participant.team_size || 1}
                            </div>
                          </div>
                          
                          {participant.project_title && (
                            <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                              {participant.project_title}
                            </p>
                          )}
                          
                          <div className="flex flex-wrap gap-1.5">
                            {participant.specialty && (
                              <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 text-xs">
                                {specialtyLabels[participant.specialty] || participant.specialty}
                              </Badge>
                            )}
                            {participant.organization_type && (
                              <Badge variant="outline" className="text-xs">
                                {orgTypeLabels[participant.organization_type] || participant.organization_type}
                              </Badge>
                            )}
                          </div>
                          
                          {participant.skills && participant.skills.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-slate-100">
                              <div className="flex flex-wrap gap-1">
                                {participant.skills.slice(0, 3).map(skill => (
                                  <span key={skill} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                    {skill}
                                  </span>
                                ))}
                                {participant.skills.length > 3 && (
                                  <span className="text-xs text-slate-400">
                                    +{participant.skills.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}