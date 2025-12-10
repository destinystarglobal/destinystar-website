'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import FormField from './FormField'
import { Send } from 'lucide-react'
import Logo from './Logo'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ProjectForm() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  
  const formSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    phone: z.string().min(4, 'Please enter a valid phone number including country code'),
    companyName: z.string().optional(),
    projectType: z.array(z.string()).min(1, 'Please select at least one project type'),
    industry: z.string().min(2, 'Please specify your industry'),
    targetAudience: z.string().optional(),
    keyFeatures: z.array(z.string()).min(1, 'Please select at least one feature'),
    designPreference: z.enum(['modern-minimalist', 'bold-creative', 'professional-corporate', 'custom'], {
      required_error: 'Please select a design preference',
    }),
    hasExistingWebsite: z.enum(['yes', 'no'], {
      required_error: 'Please specify if you have an existing website',
    }),
    existingWebsiteUrl: z.string().optional(),
    timeline: z.enum(['urgent', '1-3-months', '3-6-months', 'flexible'], {
      required_error: 'Please select a timeline',
    }),
    budgetRange: z.string().min(1, 'Please enter your budget').refine(
      (val) => {
        const numValue = val.replace(/[^0-9.]/g, '')
        return numValue.length > 0 && !isNaN(parseFloat(numValue))
      },
      { message: 'Please enter a valid budget amount' }
    ),
    projectGoals: z.array(z.string()).min(1, 'Please select at least one goal'),
    specificRequirements: z.string().optional(),
  })

  type FormData = z.infer<typeof formSchema>

  const projectTypes = [
    { value: 'website', label: t.form.projectTypes.website },
    { value: 'web-app', label: t.form.projectTypes.webApp },
    { value: 'ecommerce', label: t.form.projectTypes.ecommerce },
    { value: 'landing-page', label: t.form.projectTypes.landingPage },
    { value: 'other', label: t.form.projectTypes.other },
  ]

  const keyFeatures = [
    t.form.features.responsive,
    t.form.features.seo,
    t.form.features.ecommerce,
    t.form.features.auth,
    t.form.features.cms,
    t.form.features.analytics,
    t.form.features.payment,
    t.form.features.multilang,
    t.form.features.blog,
    t.form.features.forms,
    t.form.features.social,
    t.form.features.animations,
  ]

  const designPreferences = [
    { value: 'modern-minimalist', label: t.form.design.modern },
    { value: 'bold-creative', label: t.form.design.bold },
    { value: 'professional-corporate', label: t.form.design.professional },
    { value: 'custom', label: t.form.design.custom },
  ]

  const timelines = [
    { value: 'urgent', label: t.form.timeline.urgent },
    { value: '1-3-months', label: t.form.timeline.short },
    { value: '3-6-months', label: t.form.timeline.medium },
    { value: 'flexible', label: t.form.timeline.flexible },
  ]

  const projectGoals = [
    t.form.goals.sales,
    t.form.goals.awareness,
    t.form.goals.engagement,
    t.form.goals.leads,
    t.form.goals.presence,
    t.form.goals.support,
    t.form.goals.showcase,
    t.form.goals.other,
  ]
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const hasExistingWebsite = watch('hasExistingWebsite')
  const selectedFeatures = watch('keyFeatures') || []
  const selectedGoals = watch('projectGoals') || []
  const selectedProjectTypes = watch('projectType') || []

  const toggleFeature = (feature: string) => {
    const current = selectedFeatures
    if (current.includes(feature)) {
      setValue('keyFeatures', current.filter((f) => f !== feature))
    } else {
      setValue('keyFeatures', [...current, feature])
    }
  }

  const toggleGoal = (goal: string) => {
    const current = selectedGoals
    if (current.includes(goal)) {
      setValue('projectGoals', current.filter((g) => g !== goal))
    } else {
      setValue('projectGoals', [...current, goal])
    }
  }

  const toggleProjectType = (type: string) => {
    const current = selectedProjectTypes
    if (current.includes(type)) {
      setValue('projectType', current.filter((t) => t !== type))
    } else {
      setValue('projectType', [...current, type])
    }
  }

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus('success')
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.section
      ref={ref}
      id="contact"
      className="relative py-12 md:py-20 lg:py-28 bg-black overflow-hidden"
      style={{ opacity }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          style={{ 
            y,
            backgroundImage: `radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                              radial-gradient(circle at 70% 70%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)`,
          }}
          className="absolute inset-0"
        />
      </div>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        animate={{ x: ['-8px', '0px', '8px', '0px', '-8px'] }}
        transition={{ duration: 50, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 md:mb-14"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white mb-4 md:mb-6">
            {t.form.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            {t.form.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-2xl md:rounded-3xl blur-3xl" />
          <div className="relative bg-gray-900/80 backdrop-blur-2xl rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
              {/* Contact Information */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 md:mb-6 text-white">{t.form.sections.contact}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <FormField
                    label={t.form.fields.name}
                    {...register('name')}
                    error={errors.name?.message}
                    required
                    className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                  />
                  <FormField
                    label={t.form.fields.email}
                    type="email"
                    {...register('email')}
                    error={errors.email?.message}
                    required
                    className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                  />
                  <FormField
                    label={t.form.fields.phone}
                    type="tel"
                    {...register('phone')}
                    error={errors.phone?.message}
                    required
                    className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                    placeholder="+44 7123 456789"
                  />
                  <FormField
                    label={t.form.fields.company}
                    {...register('companyName')}
                    error={errors.companyName?.message}
                    className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 md:mb-6 text-white">{t.form.sections.details}</h3>
                
                <div className="mb-4 md:mb-6">
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2 md:mb-3">
                    {t.form.sections.details} <span className="text-red-400">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                    {projectTypes.map((type) => (
                      <label
                        key={type.value}
                        className={`flex items-center p-3 md:p-4 border rounded-lg md:rounded-xl cursor-pointer hover:bg-gray-800/50 hover:border-primary-500 transition-all ${
                          selectedProjectTypes.includes(type.value)
                            ? 'bg-primary-500/20 border-primary-500'
                            : 'bg-gray-800/30 border-gray-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedProjectTypes.includes(type.value)}
                          onChange={() => toggleProjectType(type.value)}
                          className="mr-2 md:mr-3 accent-primary-500 flex-shrink-0"
                        />
                        <span className="text-xs sm:text-sm text-gray-300 break-words">{type.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.projectType && (
                    <p className="mt-2 text-xs sm:text-sm text-red-400">{errors.projectType.message}</p>
                  )}
                </div>

                <FormField
                  label={t.form.fields.industry}
                  {...register('industry')}
                  error={errors.industry?.message}
                  placeholder="e.g., Healthcare, E-commerce, Technology"
                  required
                  className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                />

                <FormField
                  label={t.form.fields.audience}
                  textarea
                  rows={3}
                  {...register('targetAudience')}
                  error={errors.targetAudience?.message}
                  placeholder="Describe your primary target audience..."
                  className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                />
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{t.form.sections.features}</h3>
                <p className="text-xs sm:text-sm text-gray-400 mb-3 md:mb-4">{t.form.sections.featuresHint}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                  {keyFeatures.map((feature) => (
                    <label
                      key={feature}
                      className={`flex items-start p-2.5 md:p-3 border rounded-lg md:rounded-xl cursor-pointer transition-all ${
                        selectedFeatures.includes(feature)
                          ? 'border-primary-500 bg-primary-500/20 text-white'
                          : 'border-gray-700 bg-gray-800/30 text-gray-300 hover:bg-gray-800/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedFeatures.includes(feature)}
                        onChange={() => toggleFeature(feature)}
                        className="mr-2 md:mr-2.5 accent-primary-500 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-xs sm:text-sm leading-tight break-words">{feature}</span>
                    </label>
                  ))}
                </div>
                {errors.keyFeatures && (
                  <p className="mt-2 text-xs sm:text-sm text-red-400">{errors.keyFeatures.message}</p>
                )}
              </div>

              {/* Design Preferences */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{t.form.sections.design}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                  {designPreferences.map((pref) => (
                    <label
                      key={pref.value}
                      className="flex items-center p-3 md:p-4 border border-gray-700 rounded-lg md:rounded-xl cursor-pointer hover:bg-gray-800/50 hover:border-primary-500 transition-all bg-gray-800/30"
                    >
                      <input
                        type="radio"
                        value={pref.value}
                        {...register('designPreference')}
                        className="mr-2 md:mr-3 accent-primary-500 flex-shrink-0"
                      />
                      <span className="text-xs sm:text-sm text-gray-300 break-words">{pref.label}</span>
                    </label>
                  ))}
                </div>
                {errors.designPreference && (
                  <p className="mt-2 text-xs sm:text-sm text-red-400">{errors.designPreference.message}</p>
                )}
              </div>

              {/* Existing Website */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{t.form.sections.website}</h3>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
                  <label className="flex items-center text-sm sm:text-base text-gray-300">
                    <input
                      type="radio"
                      value="yes"
                      {...register('hasExistingWebsite')}
                      className="mr-2 accent-primary-500 flex-shrink-0"
                    />
                    <span>{t.form.existing.yes}, I have an existing website</span>
                  </label>
                  <label className="flex items-center text-sm sm:text-base text-gray-300">
                    <input
                      type="radio"
                      value="no"
                      {...register('hasExistingWebsite')}
                      className="mr-2 accent-primary-500 flex-shrink-0"
                    />
                    <span>{t.form.existing.no}, this is a new project</span>
                  </label>
                </div>
                {errors.hasExistingWebsite && (
                  <p className="mt-1 text-xs sm:text-sm text-red-400">{errors.hasExistingWebsite.message}</p>
                )}
                {hasExistingWebsite === 'yes' && (
                  <FormField
                    label={t.form.fields.websiteUrl}
                    type="url"
                    {...register('existingWebsiteUrl')}
                    error={errors.existingWebsiteUrl?.message}
                    placeholder="https://example.com"
                    className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                  />
                )}
              </div>

              {/* Timeline & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                    {t.form.sections.timeline} <span className="text-red-400">*</span>
                  </label>
                  <select
                    {...register('timeline')}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-700 rounded-lg md:rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-800/50 text-white"
                  >
                    <option value="">Select timeline...</option>
                    {timelines.map((timeline) => (
                      <option key={timeline.value} value={timeline.value}>
                        {timeline.label}
                      </option>
                    ))}
                  </select>
                  {errors.timeline && (
                    <p className="mt-1 text-xs sm:text-sm text-red-400">{errors.timeline.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                    {t.form.sections.budget} <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-sm sm:text-base text-gray-400 pointer-events-none">
                      {t.form.budget.currency}
                    </div>
                    <input
                      type="text"
                      {...register('budgetRange')}
                      placeholder="Enter your budget amount"
                      className="w-full pl-12 sm:pl-16 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-700 rounded-lg md:rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-800/50 text-white placeholder-gray-500"
                    />
                  </div>
                  {errors.budgetRange && (
                    <p className="mt-1 text-xs sm:text-sm text-red-400">{errors.budgetRange.message}</p>
                  )}
                </div>
              </div>

              {/* Project Goals */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{t.form.sections.goals}</h3>
                <p className="text-xs sm:text-sm text-gray-400 mb-3 md:mb-4">{t.form.sections.featuresHint}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                  {projectGoals.map((goal) => (
                    <label
                      key={goal}
                      className={`flex items-start p-2.5 md:p-3 border rounded-lg md:rounded-xl cursor-pointer transition-all ${
                        selectedGoals.includes(goal)
                          ? 'border-primary-500 bg-primary-500/20 text-white'
                          : 'border-gray-700 bg-gray-800/30 text-gray-300 hover:bg-gray-800/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedGoals.includes(goal)}
                        onChange={() => toggleGoal(goal)}
                        className="mr-2 md:mr-2.5 accent-primary-500 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-xs sm:text-sm leading-tight break-words">{goal}</span>
                    </label>
                  ))}
                </div>
                {errors.projectGoals && (
                  <p className="mt-2 text-xs sm:text-sm text-red-400">{errors.projectGoals.message}</p>
                )}
              </div>

              {/* Specific Requirements */}
              <div>
                <FormField
                  label={t.form.fields.requirements}
                  textarea
                  rows={5}
                  {...register('specificRequirements')}
                  error={errors.specificRequirements?.message}
                  placeholder="Any additional information about your project..."
                  className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
                />
              </div>

              {/* Submit Button */}
              <div>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 md:p-4 bg-green-500/20 border border-green-500/50 rounded-lg md:rounded-xl text-xs sm:text-sm md:text-base text-green-400"
                  >
                    {t.form.success}
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 md:p-4 bg-red-500/20 border border-red-500/50 rounded-lg md:rounded-xl text-xs sm:text-sm md:text-base text-red-400"
                  >
                    {t.form.error}
                  </motion.div>
                )}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full group flex items-center justify-center gap-2 md:gap-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-3.5 md:py-5 rounded-lg md:rounded-xl text-sm sm:text-base md:text-lg font-bold shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    t.form.submitting
                  ) : (
                    <>
                      <span className="whitespace-nowrap">{t.form.submit}</span>
                      <Send className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Footer integrated into design */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 lg:mt-32 text-center px-4"
        >
          <div className="flex flex-col items-center gap-4 mb-4">
            <Logo size="2xl" animated />
            <div className="text-2xl sm:text-3xl md:text-4xl font-black bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              DestinyStar
            </div>
          </div>
          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} DestinyStar. Transforming digital experiences.
          </p>
          </motion.div>
        </motion.div>
      </motion.section>
    )
  }
