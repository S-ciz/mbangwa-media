import { Trophy, Tv, Globe, Award, Calendar, Mic } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { CTASection } from '../components/sections';

const milestones = [
  {
    year: '1996',
    title: 'MRF Pace Foundation',
    description: 'Trained under legendary coach Dennis Lillee at the prestigious MRF Pace Foundation in Chennai.',
  },
  {
    year: '1996-2002',
    title: 'International Cricket Career',
    description: 'Represented Zimbabwe in 15 Test matches and 29 ODIs as a right-arm fast bowler.',
  },
  {
    year: '2005',
    title: 'Broadcasting Career Begins',
    description: 'Transitioned from playing to commentary, beginning an illustrious broadcasting journey.',
  },
  {
    year: 'Present',
    title: 'Global Recognition',
    description: 'Works with SuperSport, Sky Sports, ESPN, Sony, and Major League Cricket covering major tournaments worldwide.',
  },
];

const stats = [
  { icon: Trophy, value: '15', label: 'Test Matches' },
  { icon: Mic, value: '29', label: 'ODIs Played' },
  { icon: Tv, value: '15+', label: 'Years Broadcasting' },
  { icon: Globe, value: '5+', label: 'Major Networks' },
  { icon: Award, value: '10+', label: 'World Cups Covered' },
  { icon: Calendar, value: '1996', label: 'Career Start' },
];

const networks = [
  'SuperSport',
  'Sky Sports',
  'ESPN Star Sports',
  'Ten Sports',
  'Sony Pictures Networks India',
  'Major League Cricket',
  'SA20',
];

const MilestoneCard = ({ milestone, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`
        relative pl-8 pb-12 border-l-2 border-neutral-200 last:border-l-transparent last:pb-0
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Year Dot */}
      <div className="absolute -left-3 top-0 w-6 h-6 bg-primary-500 rounded-full border-4 border-white shadow-lg" />

      {/* Year Badge */}
      <span className="inline-block px-3 py-1 mb-3 text-sm font-semibold text-primary-600 bg-primary-50 rounded-full">
        {milestone.year}
      </span>

      <h3 className="font-display font-bold text-xl text-neutral-900 mb-2">
        {milestone.title}
      </h3>
      <p className="text-neutral-600 leading-relaxed">
        {milestone.description}
      </p>
    </div>
  );
};

export const About = () => {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [bioRef, bioVisible] = useScrollAnimation();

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
              About Pommie
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Mpumelelo "Pommie" Mbangwa
            </h1>
            <p className="text-xl text-neutral-400 leading-relaxed">
              Former Zimbabwe cricketer turned world-renowned cricket commentator. An iconic voice in cricket broadcasting.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-16 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary-50 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div className="font-display font-bold text-3xl text-neutral-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-500">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-200 to-neutral-300 sticky top-32">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-neutral-400/30" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-100 rounded-3xl -z-10" />
            </div>

            {/* Content */}
            <div
              ref={bioRef}
              className={`
                transition-all duration-700 ease-out
                ${bioVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <h2 className="font-display font-bold text-3xl md:text-4xl text-neutral-900 mb-8">
                From Playing Days to the Commentary Box
              </h2>

              <div className="prose prose-lg text-neutral-600 space-y-6">
                <p>
                  Born on June 26, 1976, Mpumelelo Mbangwa emerged as a promising fast bowler for Zimbabwe during the 1990s. In 1996, he trained at the prestigious MRF Pace Foundation under legendary coach Dennis Lillee, honing his skills as a right-arm fast bowler.
                </p>
                <p>
                  His international career saw him represent Zimbabwe in 15 Test matches and 29 One Day Internationals between 1996 and 2002. Though his playing career was relatively brief, it established the foundation for what would become an even more impactful broadcasting career.
                </p>
                <p>
                  Beginning in 2005, Mbangwa transitioned to commentary and has since worked with major networks including SuperSport, Sky Sports, ESPN Star Sports, Ten Sports, Sony Pictures Networks India, and Major League Cricket. He currently serves on the SA20 commentary panel alongside Ravi Shastri, Kevin Pietersen, and AB de Villiers.
                </p>
                <p>
                  His commentary style is characterized by emotional depth, technical accuracy, and infectious enthusiasm. A viral moment during the Zimbabwe vs Pakistan T20 World Cup match highlighted his passionate delivery and deep connection to the game.
                </p>
              </div>

              {/* Networks */}
              <div className="mt-10 pt-10 border-t border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-4">Networks & Broadcasters</h3>
                <div className="flex flex-wrap gap-2">
                  {networks.map((network) => (
                    <span
                      key={network}
                      className="px-4 py-2 bg-neutral-100 text-neutral-600 text-sm font-medium rounded-full"
                    >
                      {network}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Career Journey"
            title="Key Milestones"
            description="A journey from the cricket pitch to becoming one of the most recognizable voices in international cricket broadcasting."
          />

          <div className="max-w-2xl mx-auto">
            {milestones.map((milestone, index) => (
              <MilestoneCard key={milestone.year} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
};

export default About;
