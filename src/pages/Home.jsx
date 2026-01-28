import { Hero, ServicesPreview, AboutPreview, VideosPreview, CTASection } from '../components/sections';
import { ArrowRight, Trophy, Tv, Globe } from 'lucide-react';
export const Home = () => {

  const highlights = [
    {
      icon: Trophy,
      stat: '15 Tests',
      label: 'For Zimbabwe',
    },
    {
      icon: Tv,
      stat: '15+ Years',
      label: 'Broadcasting',
    },
    {
      icon: Globe,
      stat: '5+',
      label: 'Major Networks',
    },
  ];
  return (
    <>
      <Hero />
      <ServicesPreview />
      <AboutPreview>
             <div className="absolute -right-8 top-1/2 -translate-y-1/2 p-6 bg-white rounded-2xl shadow-2xl shadow-neutral-200/50 border border-neutral-100 hidden md:block">
              <div className="space-y-4">
                {highlights.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary-500" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-neutral-900">{item.stat}</div>
                      <div className="text-sm text-neutral-500">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
      </AboutPreview>
      <VideosPreview />
      <CTASection />
    </>
  );
};

export default Home;
