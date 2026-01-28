import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import Button from "../ui/Button";

const defaultTitle = "From the Pitch to the Commentary Box";
const defaultText = `Mpumelelo "Pommie" Mbangwa is a former Zimbabwe cricketer who
                transitioned to become a world-renowned cricket commentator. His
                journey from playing 15 Test matches and 29 ODIs for Zimbabwe to
                becoming one of the most recognizable voices in cricket
                broadcasting is an inspiring story.

                 Having covered World Cups, bilateral series, and T20 tournaments
                for SuperSport, Sky Sports, ESPN, Sony Pictures Networks India,
                and Major League Cricket, Pommie brings decades of experience to
                every broadcast.
                
                `;

export const AboutPreview = ({
  children,
  title = defaultTitle,
  text = defaultText,
  categories = ["SuperSport", "Sky Sports", "ESPN", "Sony", "MLC"],
  image= "https://images.pexels.com/photos/30401506/pexels-photo-30401506.jpeg"
}) => {
  const [ref, isVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div
            ref={imageRef}
            className={`
              relative
              transition-all duration-700 ease-out
              ${imageVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}
            `}
          >
            {/* Main Image Placeholder */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* <div className="w-24 h-24 rounded-full bg-neutral-400/30" /> */}
                <img src={image}/>
              </div>
            </div>

            {/* Floating Stats Card */}
            {children}

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-100 rounded-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-50 rounded-2xl -z-10" />
          </div>

          {/* Content Side */}
          <div
            ref={ref}
            className={`
              transition-all duration-700 ease-out delay-200
              ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}
            `}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-primary-500 bg-primary-50 rounded-full">
               Pommie
            </span>

            <h2 className="font-display font-bold text-4xl md:text-5xl text-neutral-900 leading-tight mb-6">
              {title}
            </h2>

            <div className="space-y-4 text-neutral-600 leading-relaxed mb-8">
              {text}
            </div>

            {/* Network Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {categories.map((network) => (
                <span
                  key={network}
                  className="px-4 py-2 bg-neutral-100 text-neutral-600 text-sm font-medium rounded-full"
                >
                  {network}
                </span>
              ))}
            </div>

            {/* <Button to="/about" variant="dark" size="lg" icon={ArrowRight}>
              Read Full Story
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
