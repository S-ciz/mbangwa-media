import { useState } from 'react';
import { Mic, Users, Film, Headphones, Briefcase, ArrowRight, Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { CTASection } from '../components/sections';

const services = [
  {
    id: 'commentary',
    icon: Mic,
    title: 'Sports Commentary',
    shortDescription: 'Professional cricket commentary for television and digital platforms.',
    fullDescription: 'Professional cricket commentary for television and digital platforms with experience across major networks including SuperSport, Sky Sports, ESPN, Sony Pictures Networks India, and Major League Cricket.',
    features: [
      'Expert analysis and tactical insights',
      'Passionate delivery that brings matches to life',
      'Live or pre-recorded commentary options',
      'Coverage for international and domestic events',
    ],
    idealFor: [
      'International tournaments',
      'Domestic leagues',
      'T20 franchises',
      'Test series',
      'ODI matches',
      'Special cricket events',
    ],
  },
  {
    id: 'hosting',
    icon: Users,
    title: 'MC & Event Hosting',
    shortDescription: 'Professional hosting for sports events and corporate functions.',
    fullDescription: 'Professional hosting services for sports events, award ceremonies, product launches, and corporate functions. Bringing energy, professionalism, and industry expertise to every event.',
    features: [
      'Sports events and award ceremonies',
      'Corporate functions and product launches',
      'Professional stage presence',
      'Seamless event flow management',
    ],
    idealFor: [
      'Cricket award ceremonies',
      'Sports product launches',
      'Corporate events',
      'Charity galas',
      'Fan engagement events',
    ],
  },
  {
    id: 'production',
    icon: Film,
    title: 'Program Production',
    shortDescription: 'Sports program conceptualization and production.',
    fullDescription: 'End-to-end sports program conceptualization and production services. From initial concept development to final delivery, bringing creative vision and broadcasting expertise together.',
    features: [
      'Program conceptualization',
      'Content development',
      'Production oversight',
      'Quality assurance',
    ],
    idealFor: [
      'Sports documentaries',
      'Interview series',
      'Analysis shows',
      'Behind-the-scenes content',
    ],
  },
  {
    id: 'voiceover',
    icon: Headphones,
    title: 'Voice-Over Services',
    shortDescription: 'Professional voice-over for various media formats.',
    fullDescription: 'Professional voice-over services for documentaries, commercials, promotional content, and more. Distinctive voice and years of broadcasting experience ensure premium quality.',
    features: [
      'Documentary narration',
      'Commercial voice-overs',
      'Promotional content',
      'Corporate videos',
    ],
    idealFor: [
      'Sports documentaries',
      'Brand commercials',
      'Promotional videos',
      'Corporate presentations',
    ],
  },
  {
    id: 'consulting',
    icon: Briefcase,
    title: 'Media & Business Consulting',
    shortDescription: 'Strategic consulting for sports media projects.',
    fullDescription: 'Strategic consulting services for sports media projects and business ventures. Leverage decades of industry experience for your media strategy and business development.',
    features: [
      'Media strategy development',
      'Business consulting',
      'Industry insights',
      'Network connections',
    ],
    idealFor: [
      'Media startups',
      'Broadcasting companies',
      'Sports organizations',
      'Content creators',
    ],
  },
];

const ServiceCard = ({ service, isActive, onClick, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`
        relative p-6 rounded-2xl cursor-pointer
        transition-all duration-300 ease-out
        ${isActive
          ? 'bg-primary-500 text-white shadow-xl shadow-primary-500/30'
          : 'bg-white border border-neutral-200 hover:border-primary-200 hover:shadow-lg'
        }
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className={`
        w-12 h-12 rounded-xl flex items-center justify-center mb-4
        ${isActive ? 'bg-white/20' : 'bg-primary-50'}
      `}>
        <Icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-primary-500'}`} />
      </div>
      <h3 className={`font-display font-bold text-lg mb-2 ${isActive ? 'text-white' : 'text-neutral-900'}`}>
        {service.title}
      </h3>
      <p className={`text-sm ${isActive ? 'text-white/80' : 'text-neutral-600'}`}>
        {service.shortDescription}
      </p>
    </div>
  );
};

const ServiceDetail = ({ service }) => {
  const [ref, isVisible] = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      <div className="bg-white rounded-3xl border border-neutral-200 p-8 md:p-12">
        <div className="flex items-start gap-6 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center flex-shrink-0">
            <Icon className="w-8 h-8 text-primary-500" />
          </div>
          <div>
            <h2 className="font-display font-bold text-3xl text-neutral-900 mb-3">
              {service.title}
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Features */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">What's Included</h3>
            <ul className="space-y-3">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" />
                  </div>
                  <span className="text-neutral-600">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ideal For */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">Ideal For</h3>
            <div className="flex flex-wrap gap-2">
              {service.idealFor.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-neutral-100 text-neutral-600 text-sm font-medium rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-neutral-200">
          <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
            Book This Service
          </Button>
        </div>
      </div>
    </div>
  );
};

export const Services = () => {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-primary-400 bg-primary-500/10 rounded-full border border-primary-500/20">
              Our Services
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              World-Class Sports Media Services
            </h1>
            <p className="text-xl text-neutral-400 leading-relaxed">
              Backed by 15+ years of broadcasting experience across major international networks and tournaments.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="What We Offer"
            title="Comprehensive Media Solutions"
            description="From live commentary to strategic consulting, explore our full range of professional services."
          />

          {/* Service Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                isActive={activeService.id === service.id}
                onClick={() => setActiveService(service)}
                index={index}
              />
            ))}
          </div>

          {/* Service Detail */}
          <ServiceDetail key={activeService.id} service={activeService} />
        </div>
      </section>

      <CTASection />
    </>
  );
};

export default Services;
