import { Link } from 'react-router-dom';
import { Mail, Twitter, Instagram, Youtube, ArrowRight, Heart } from 'lucide-react';
import Button from '../ui/Button';

const footerLinks = {
  navigation: [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Media Training', path: '/media-training' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ],
  services: [
    { name: 'Sports Commentary', path: '/services#commentary' },
    { name: 'MC & Hosting', path: '/services#hosting' },
    { name: 'Voice-Over', path: '/services#voiceover' },
    { name: 'Media Consulting', path: '/services#consulting' },
  ],
  social: [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/mmbangwa' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/mmbangwa' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/@mbangwamedia' },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="font-display font-bold text-2xl md:text-3xl mb-2">
                Stay in the Loop
              </h3>
              <p className="text-neutral-400">
                Subscribe to our newsletter for the latest updates and insights.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 bg-neutral-900 border border-neutral-800 rounded-full text-white placeholder-neutral-500 focus:outline-none focus:border-primary-500 transition-colors w-full sm:w-80"
              />
              <Button variant="primary" icon={ArrowRight}>
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="font-display font-bold text-xl text-white">
                Mbangwa Media
              </span>
            </Link>
            <p className="text-neutral-400 leading-relaxed mb-6">
              Professional sports commentary & media training led by Zimbabwean cricket legend Mpumelelo "Pommie" Mbangwa.
            </p>
            <div className="flex gap-3">
              {footerLinks.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-primary-500 hover:bg-primary-500/10 transition-all duration-300"
                  aria-label={item.name}
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-semibold text-white mb-6">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-neutral-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-neutral-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold text-white mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href="mailto:info@mbangwamedia.com"
                className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>info@mbangwamedia.com</span>
              </a>
              <a
                href="mailto:mm@mbangwamedia.com"
                className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>mm@mbangwamedia.com</span>
              </a>
              <p className="text-sm text-neutral-500 mt-4">
                For bookings and inquiries
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
            <p>© 2026 Mbangwa Media. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-primary-500" /> for cricket lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
