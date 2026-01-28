import { Link } from 'react-router-dom';
import { Mic, GraduationCap, Users, Video, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeader from '../ui/SectionHeader';

const services = [
  {
    icon: Mic,
    title: 'Commentary',
    description: 'Professional sports commentary for international broadcasts. Expert analysis and passionate delivery that brings matches to life.',
    link: '/services#commentary',
  },
  {
    icon: GraduationCap,
    title: 'Media Training',
    description: 'Comprehensive training in sports media. Learn commentary, interviewing, presentation, and voice-over techniques.',
    link: '/media-training',
  },
  {
    icon: Users,
    title: 'MC & Hosting',
    description: 'Professional hosting for sports events, award ceremonies, product launches, and corporate functions.',
    link: '/services#hosting',
  },
  {
    icon: Video,
    title: 'Content Creation',
    description: 'Cricket analysis and interviews on YouTube. In-depth discussions with cricket legends and rising stars.',
    link: 'https://youtube.com/@mbangwamedia',
    external: true,
  },
];

const ServiceCard = ({ service, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const Icon = service.icon;

  const content = (
    <div
      ref={ref}
      className={`
        group relative p-8 bg-white rounded-2xl border border-neutral-200
        transition-all duration-500 ease-out
        hover:border-primary-200 hover:shadow-xl hover:shadow-primary-100/50 hover:-translate-y-2
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
        <Icon className="w-7 h-7 text-primary-500" />
      </div>

      {/* Content */}
      <h3 className="font-display font-bold text-xl text-neutral-900 mb-3">
        {service.title}
      </h3>
      <p className="text-neutral-600 leading-relaxed mb-6">
        {service.description}
      </p>

      {/* Link */}
      <div className="flex items-center gap-2 text-primary-500 font-semibold text-sm group/link">
        <span className="group-hover/link:mr-1 transition-all duration-300">Learn more</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
      </div>

      {/* Hover Gradient */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/[0.02] group-hover:to-primary-500/[0.05] transition-all duration-300" />
    </div>
  );

  if (service.external) {
    return (
      <a href={service.link} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <Link to={service.link}>{content}</Link>;
};

export const ServicesPreview = () => {
  return (
    <section className="py-24 md:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What We Offer"
          title="World-Class Media Services"
          description="From live commentary to comprehensive media training, we deliver excellence across every aspect of sports broadcasting."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
