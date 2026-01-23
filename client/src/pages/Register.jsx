import React, { useState } from 'react';
import { apiClient } from '@/api/apiClient';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  User, 
  Building2, 
  Lightbulb,
  X,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const skillOptions = [
  'Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras',
  'Natural Language Processing', 'Computer Vision', 'Deep Learning',
  'Machine Learning', 'Data Analysis', 'Cloud Computing (AWS/GCP/Azure)',
  'Docker', 'Kubernetes', 'React', 'Node.js', 'SQL', 'NoSQL',
  'LLM/GPT', 'Stable Diffusion', 'LangChain', 'RAG', 'MLOps'
];

const specialties = [
  { value: 'machine_learning', label: 'Machine Learning' },
  { value: 'computer_vision', label: 'Computer Vision' },
  { value: 'nlp', label: 'Natural Language Processing' },
  { value: 'robotics', label: 'Robotics' },
  { value: 'generative_ai', label: 'Generative AI' },
  { value: 'data_science', label: 'Data Science' },
  { value: 'other', label: 'Other' },
];

const organizationTypes = [
  { value: 'startup', label: 'Startup' },
  { value: 'university', label: 'University / Academic' },
  { value: 'corporate', label: 'Corporate / Enterprise' },
  { value: 'independent', label: 'Independent / Freelance' },
];

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    team_name: '',
    team_size: 1,
    leader_name: '',
    leader_email: '',
    leader_phone: '',
    organization: '',
    organization_type: '',
    specialty: '',
    skills: [],
    project_title: '',
    project_description: '',
    website: '',
    agreed_to_terms: false
  });

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await apiClient.entities.Participant.create(formData);
    setIsSuccess(true);
    setIsSubmitting(false);
  };

  const isStep1Valid = formData.leader_name && formData.leader_email && formData.team_name;
  const isStep2Valid = formData.organization && formData.organization_type && formData.specialty;
  const isStep3Valid = formData.project_title && formData.agreed_to_terms;

  const steps = [
    { number: 1, title: 'Team Info', icon: User },
    { number: 2, title: 'Organization', icon: Building2 },
    { number: 3, title: 'Project', icon: Lightbulb },
  ];

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-16 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Registration Complete!</h1>
          <p className="text-slate-600 mb-8">
            Thank you for registering for the 2026 DFW AI & Startup Competition. 
            We've sent a confirmation email to <strong>{formData.leader_email}</strong>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Home')}>
              <Button variant="outline" className="w-full sm:w-auto">
                Back to Home
              </Button>
            </Link>
            <Link to={createPageUrl('Participants')}>
              <Button className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600">
                View All Participants
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-8 md:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Register Your Team
          </h1>
          <p className="text-slate-600">
            Complete the form below to join the 2026 DFW AI & Startup Competition
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 md:gap-4">
            {steps.map((s, index) => (
              <React.Fragment key={s.number}>
                <div
                  className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full transition-all duration-300 ${
                    step === s.number
                      ? 'bg-indigo-600 text-white'
                      : step > s.number
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full flex items-center justify-center">
                    {step > s.number ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <s.icon className="w-4 h-4" />
                    )}
                  </div>
                  <span className="hidden md:inline text-sm font-medium">{s.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 md:w-16 h-0.5 ${step > s.number ? 'bg-green-500' : 'bg-slate-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-0 shadow-xl rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-6">
              <CardTitle className="text-xl">
                Step {step}: {steps[step - 1].title}
              </CardTitle>
              <CardDescription className="text-indigo-100">
                {step === 1 && 'Tell us about your team and team leader'}
                {step === 2 && 'Share your organization and expertise details'}
                {step === 3 && 'Describe your AI project and agree to terms'}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              {/* Step 1: Team Info */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="team_name">Team Name *</Label>
                      <Input
                        id="team_name"
                        placeholder="Enter your team name"
                        value={formData.team_name}
                        onChange={(e) => updateField('team_name', e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="team_size">Team Size</Label>
                      <Select
                        value={formData.team_size.toString()}
                        onValueChange={(value) => updateField('team_size', parseInt(value))}
                      >
                        <SelectTrigger className="h-12 rounded-xl">
                          <SelectValue placeholder="Select team size" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <SelectItem key={n} value={n.toString()}>
                              {n} {n === 1 ? 'member' : 'members'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="leader_name">Team Leader Name *</Label>
                    <Input
                      id="leader_name"
                      placeholder="Full name"
                      value={formData.leader_name}
                      onChange={(e) => updateField('leader_name', e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="leader_email">Email Address *</Label>
                      <Input
                        id="leader_email"
                        type="email"
                        placeholder="email@example.com"
                        value={formData.leader_email}
                        onChange={(e) => updateField('leader_email', e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="leader_phone">Phone Number</Label>
                      <Input
                        id="leader_phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.leader_phone}
                        onChange={(e) => updateField('leader_phone', e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Organization */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="organization">Organization Name *</Label>
                      <Input
                        id="organization"
                        placeholder="Company or university name"
                        value={formData.organization}
                        onChange={(e) => updateField('organization', e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Organization Type *</Label>
                      <Select
                        value={formData.organization_type}
                        onValueChange={(value) => updateField('organization_type', value)}
                      >
                        <SelectTrigger className="h-12 rounded-xl">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {organizationTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Primary AI Specialty *</Label>
                    <Select
                      value={formData.specialty}
                      onValueChange={(value) => updateField('specialty', value)}
                    >
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select your specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.map((spec) => (
                          <SelectItem key={spec.value} value={spec.value}>
                            {spec.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label>Technical Skills (Select all that apply)</Label>
                    <div className="flex flex-wrap gap-2">
                      {skillOptions.map((skill) => (
                        <Badge
                          key={skill}
                          variant={formData.skills.includes(skill) ? 'default' : 'outline'}
                          className={`cursor-pointer px-3 py-1.5 text-sm transition-all ${
                            formData.skills.includes(skill)
                              ? 'bg-indigo-600 hover:bg-indigo-700'
                              : 'hover:bg-slate-100'
                          }`}
                          onClick={() => toggleSkill(skill)}
                        >
                          {formData.skills.includes(skill) && (
                            <Check className="w-3 h-3 mr-1" />
                          )}
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Project */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="project_title">Project Title *</Label>
                    <Input
                      id="project_title"
                      placeholder="Name of your AI project"
                      value={formData.project_title}
                      onChange={(e) => updateField('project_title', e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="project_description">Project Description</Label>
                    <Textarea
                      id="project_description"
                      placeholder="Briefly describe your AI solution and its impact..."
                      value={formData.project_description}
                      onChange={(e) => updateField('project_description', e.target.value)}
                      className="min-h-[120px] rounded-xl resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website / Portfolio URL</Label>
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://"
                      value={formData.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 space-y-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        checked={formData.agreed_to_terms}
                        onCheckedChange={(checked) => updateField('agreed_to_terms', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="terms" className="text-sm text-slate-600 font-normal cursor-pointer">
                        I agree to the{' '}
                        <Link to={createPageUrl('Rules')} className="text-indigo-600 hover:underline">
                          competition rules and terms
                        </Link>
                        . I confirm that all information provided is accurate and that my team is eligible to participate in the 2026 DFW AI & Startup Competition. *
                      </Label>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
                {step > 1 ? (
                  <Button
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="rounded-xl"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <Button
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
                    className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!isStep3Valid || isSubmitting}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl min-w-[140px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Registration
                        <Check className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}