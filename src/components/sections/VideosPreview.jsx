import { Play, ExternalLink } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

const videos = [
  {
    title: 'Unfiltered: Nasser Hussain on Cricket, Friendship & the Art of Commentary',
    thumbnail: null,
    duration: '45:32',
    views: '120K views',
    date: '2 weeks ago',
  },
  {
    title: 'Big Hitting, Family and Test Cricket: David Miller Tells All!',
    thumbnail: null,
    duration: '38:15',
    views: '85K views',
    date: '3 weeks ago',
  },
  {
    title: 'Royal Challengers Bengaluru have FINALLY done it! | 2025 IPL Wrap',
    thumbnail: null,
    duration: '28:45',
    views: '200K views',
    date: '1 month ago',
  },
];

const VideoCard = ({ video, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`
        group cursor-pointer
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900 mb-4">
        {/* Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Play className="w-6 h-6 text-white fill-white" />
          </div>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 text-white text-xs font-medium rounded">
          {video.duration}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/10 transition-colors duration-300" />
      </div>

      {/* Info */}
      <h3 className="font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors duration-300 line-clamp-2 mb-2">
        {video.title}
      </h3>
      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <span>{video.views}</span>
        <span className="w-1 h-1 bg-neutral-400 rounded-full" />
        <span>{video.date}</span>
      </div>
    </div>
  );
};

export const VideosPreview = () => {
  return (
    <section className="py-24 md:py-32 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Latest Videos"
          title="Cricket Analysis & Interviews"
          description="In-depth discussions with cricket legends and rising stars on the Mbangwa Media YouTube channel."
          dark
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {videos.map((video, index) => (
            <VideoCard key={video.title} video={video} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Button
            href="https://youtube.com/@mbangwamedia"
            target="_blank"
            variant="outline"
            size="lg"
            icon={ExternalLink}
          >
            View All on YouTube
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideosPreview;
