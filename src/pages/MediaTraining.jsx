import { Mic, MessageSquare, Tv, Headphones, TrendingUp, Users, Award, Zap, ArrowRight, Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';

const whyTrainHere = [
  {
    icon: Award,
    title: 'Expert Instruction',
    description: 'Learn from someone with decades of broadcasting experience across World Cups, bilateral series, and major T20 tournaments.',
  },
  {
    icon: Zap,
    title: 'Real-World Experience',
    description: 'Engage in actual studio simulations using professional equipment, practicing commentary, interviews, and press conferences.',
  },
  {
    icon: Users,
    title: 'Industry Connections',
    description: 'Access to an extensive global network for networking and career opportunities in sports broadcasting.',
  },
];

const programs = [
  {
    icon: Mic,
    title: 'Sports Commentary',
    topics: [
      'Voice modulation and control',
      'Match preparation techniques',
      'Live delivery flow',
      'Narrative building',
      'Handling pressure moments',
      'Co-commentary dynamics',
      'Technical analysis skills',
      'Developing your unique voice',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Interviewing Techniques',
    topics: [
      'Research and preparation',
      'Question design strategies',
      'Active listening skills',
      'Building rapport',
      'Handling difficult moments',
      'Post-match interview strategies',
      'Feature interview techniques',
      'Professional ethics',
    ],
  },
  {
    icon: Tv,
    title: 'Broadcast Presentation',
    topics: [
      'On-camera confidence',
      'Teleprompter skills',
      'Body language mastery',
      'Studio techniques',
      'Ad-libbing and improvisation',
      'Production team collaboration',
      'Live broadcast management',
      'Personal branding',
    ],
  },
  {
    icon: Headphones,
    title: 'Voice-Over Work',
    topics: [
      'Voice control techniques',
      'Pacing and rhythm',
      'Script interpretation',
      'Recording booth techniques',
      'Microphone skills',
      'Character voices',
      'Commercial work',
      'Documentary narration',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Sports Media as a Business',
    topics: [
      'Personal branding strategies',
      'Industry networking',
      'Contract negotiations',
      'Freelance vs staff roles',
      'Portfolio building',
      'Demo reel creation',
      'Career pathway planning',
      'Financial management',
    ],
  },
];

const formats = [
  {
    title: 'One-on-One',
    description: 'Personalized coaching directly with Pommie Mbangwa',
    features: ['Customized curriculum', 'Flexible scheduling', 'Direct feedback'],
  },
  {
    title: 'Group Workshops',
    description: 'Collaborative peer learning environment',
    features: ['Interactive sessions', 'Peer feedback', 'Networking opportunities'],
  },
  {
    title: 'Practical Sessions',
    description: 'Real studio simulations with broadcast equipment',
    features: ['Professional equipment', 'Real-world scenarios', 'Recording sessions'],
  },
];

const WhyCard = ({ item, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const Icon = item.icon;

  return (
    <div
      ref={ref}
      className={`
        text-center p-8
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center">
        <Icon className="w-8 h-8 text-primary-400" />
      </div>
      <h3 className="font-display font-bold text-xl text-white mb-3">{item.title}</h3>
      <p className="text-neutral-400 leading-relaxed">{item.description}</p>
    </div>
  );
};

const ProgramCard = ({ program, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const Icon = program.icon;

  return (
    <div
      ref={ref}
      className={`
        bg-white rounded-2xl border border-neutral-200 p-8
        transition-all duration-500 ease-out
        hover:border-primary-200 hover:shadow-xl hover:-translate-y-1
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-6">
        <Icon className="w-7 h-7 text-primary-500" />
      </div>
      <h3 className="font-display font-bold text-xl text-neutral-900 mb-4">{program.title}</h3>
      <ul className="space-y-2">
        {program.topics.map((topic) => (
          <li key={topic} className="flex items-start gap-2 text-neutral-600 text-sm">
            <Check className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const FormatCard = ({ format, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`
        bg-neutral-900 rounded-2xl border border-neutral-800 p-8 text-center
        transition-all duration-500 ease-out
        hover:border-primary-500/50
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <h3 className="font-display font-bold text-xl text-white mb-3">{format.title}</h3>
      <p className="text-neutral-400 mb-6">{format.description}</p>
      <ul className="space-y-2">
        {format.features.map((feature) => (
          <li key={feature} className="text-neutral-500 text-sm">{feature}</li>
        ))}
      </ul>
    </div>
  );
};

export const MediaTraining = () => {
  const [heroRef, heroVisible] = useScrollAnimation();

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div
            ref={heroRef}
            className={`
              max-w-3xl
              transition-all duration-700 ease-out
              ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
            `}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-primary-400 bg-primary-500/10 rounded-full border border-primary-500/20">
              Media Training Academy
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Launch Your Broadcasting Career
            </h1>
            <p className="text-xl text-neutral-400 leading-relaxed mb-8">
              Comprehensive training in sports media. Learn commentary, interviewing, presentation, and voice-over techniques from one of cricket's most respected voices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="mailto:mm@mbangwamedia.com" variant="primary" size="lg" icon={ArrowRight}>
                Enquire Now
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Train Here */}
      <section className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Why Choose Us"
            title="Learn from the Best"
            description="Founded by Mpumelelo 'Pommie' Mbangwa, a former Zimbabwe National Team cricketer and internationally recognized sports commentator."
            dark
          />

          <div className="grid md:grid-cols-3 gap-8">
            {whyTrainHere.map((item, index) => (
              <WhyCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Training Programs"
            title="Comprehensive Curriculum"
            description="Our programs cover every aspect of broadcast work, from technical skills to career development."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <ProgramCard key={program.title} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Training Formats */}
      <section className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Training Formats"
            title="Flexible Learning Options"
            description="Choose the format that works best for your schedule and learning style."
            dark
          />

          <div className="grid md:grid-cols-3 gap-6">
            {formats.map((format, index) => (
              <FormatCard key={format.title} format={format} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-10">
              Contact us today to discuss your training needs and begin your path to becoming a professional sports broadcaster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="mailto:mm@mbangwamedia.com" variant="secondary" size="lg" icon={ArrowRight}>
                Training Inquiries
              </Button>
              <Button href="mailto:info@mbangwamedia.com" variant="outline" size="lg" className="border-white/30 hover:bg-white hover:text-primary-600">
                General Contact
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MediaTraining;
