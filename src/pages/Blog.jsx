import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Badge from '../components/ui/Badge';
import { useBlogs } from '../context/BlogContext';






const FeaturedPost = ({ post }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <Link
      to={`/blog/${post.slug}`}
      ref={ref}
      className={`
        group block relative rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-900 to-neutral-950
        transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      <div className="grid lg:grid-cols-2 min-h-[400px]">
        {/* Image Side */}
        <div className="relative bg-gradient-to-br from-neutral-800 to-neutral-900">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* <div className="w-24 h-24 rounded-full bg-neutral-700/50" /> */}
            <img className='object-cover lg:grid hidden' src={post.image}/>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-950/80 lg:block hidden" />
        </div>

        {/* Content Side */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="primary">{post.category}</Badge>
            <span className="text-neutral-500 text-sm">Featured</span>
          </div>

          <h2 className="font-display font-bold text-2xl lg:text-3xl text-white mb-4 group-hover:text-primary-400 transition-colors">
            {post.title}
          </h2>

          <p className="text-neutral-400 leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-4 text-sm text-neutral-500 mb-6">
            <span>{post.date}</span>
            <span className="w-1 h-1 bg-neutral-600 rounded-full" />
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>

          <div className="flex items-center gap-2 text-primary-400 font-semibold">
            <span>Read Article</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

const BlogCard = ({ post, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <Link
      to={`/blog/${post.slug}`}
      ref={ref}
      className={`
        group block bg-white rounded-2xl border border-neutral-200 overflow-hidden
        transition-all duration-500 ease-out
        hover:border-primary-200 hover:shadow-xl hover:-translate-y-1
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className={`aspect-video bg-gradient-to-br from-neutral-200 to-neutral-300 relative overflow-hidden  bg-cover bg-center`}>
        <div className="absolute inset-0 flex items-center justify-center">
          {/* <div className="w-16 h-16 rounded-full bg-neutral-400/30" /> */}
          <img src={post.image}/>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="secondary">{post.category}</Badge>
        </div>

        <h3 className="font-display font-bold text-lg text-neutral-900 mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-neutral-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-3 text-sm text-neutral-500">
          <span>{post.date}</span>
          <span className="w-1 h-1 bg-neutral-400 rounded-full" />
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
};

export const Blog = () => {

  const {blogs, loading, error} = useBlogs();

  if(loading)
  {
    return <h1 className='text-center py-5 text-2xl text-green-500'> Loading... </h1>
  }

  if(!loading && error) 
  {
     return <h1 className='text-center py-5 text-2xl text-red-500'> {error} </h1>
  }

    
  const featuredPost = blogs.find((post) => post.featured);
  const regularPosts = blogs.filter((post) => !post.featured);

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
              Blog & Insights
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Stories from the Commentary Box
            </h1>
            <p className="text-xl text-neutral-400 leading-relaxed">
              Insights, analysis, and behind-the-scenes stories from the world of cricket broadcasting.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featuredPost && <FeaturedPost post={featuredPost} />}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 items-center justify-between mb-10">
            <h2 className="font-display font-bold text-2xl text-neutral-900">Latest Articles</h2>
            <div className="flex flex-wrap gap-2">
              {['All', 'Commentary', 'Cricket Analysis', 'Media Training'].map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    cat === 'All'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white border border-neutral-200 text-neutral-600 hover:border-primary-200 hover:text-primary-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            {/* <Button variant="dark" size="lg" icon={ArrowRight}>
              Load More Articles
            </Button> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
