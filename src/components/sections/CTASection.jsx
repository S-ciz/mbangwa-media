import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import Button from '../ui/Button';

export const CTASection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          ref={ref}
          className={`
            max-w-3xl mx-auto text-center
            transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
            Ready to Elevate Your Media Skills?
          </h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Whether you need professional commentary for your broadcast or want to develop your own media career, we're here to help you succeed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/media-training" variant="secondary" size="lg" icon={ArrowRight}>
              View Training Programs
            </Button>
            <Button to="/contact" variant="outline" size="lg" className="border-white/30 hover:bg-white hover:text-primary-600">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
