import { ArrowRight, Play } from 'lucide-react';
import Button from '../ui/Button';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl animate-float animation-delay-400" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-sm text-white/80 mb-8 animate-fade-in">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span>Professional Sports Media</span>
            </div>

            {/* Heading */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6 animate-fade-in-up">
              Mbangwa
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-500">
                Media
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-neutral-400 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 animate-fade-in-up animation-delay-200">
              Professional Sports Commentary & Media Training led by Zimbabwean cricket legend Mpumelelo "Pommie" Mbangwa.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-400">
              <Button to="/media-training" variant="primary" size="lg" icon={ArrowRight}>
                Explore Media Training
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Get in Touch
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10 animate-fade-in-up animation-delay-600">
              <div>
                <div className="font-display font-bold text-3xl md:text-4xl text-white">15+</div>
                <div className="text-sm text-neutral-500">Years Broadcasting</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl md:text-4xl text-white">5+</div>
                <div className="text-sm text-neutral-500">Major Networks</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl md:text-4xl text-white">100+</div>
                <div className="text-sm text-neutral-500">Events Hosted</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative hidden lg:block animate-fade-in-up animation-delay-400">
            {/* Main Image Placeholder */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-800">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />

              {/* Placeholder Visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <Play className="w-12 h-12 text-white/60" />
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 bg-cover bg-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">PM</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Pommie Mbangwa</div>
                    <div className="text-sm text-white/60">Cricket Commentator & Media Trainer</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-500/20 rounded-2xl blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-600/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
