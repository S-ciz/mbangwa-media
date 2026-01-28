import { useState } from 'react';
import { Mail, Send, Twitter, Instagram, Youtube, ArrowRight, Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Button from '../components/ui/Button';

const contactMethods = [
  {
    icon: Mail,
    title: 'General Inquiries',
    description: 'For general questions and information',
    contact: 'info@mbangwamedia.com',
    href: 'mailto:info@mbangwamedia.com',
  },
  {
    icon: Mail,
    title: 'Bookings & Training',
    description: 'For service bookings and training inquiries',
    contact: 'mm@mbangwamedia.com',
    href: 'mailto:mm@mbangwamedia.com',
  },
];

const socialLinks = [
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/mmbangwa', handle: '@mmbangwa' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/mmbangwa', handle: '@mmbangwa' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/@mbangwamedia', handle: '@mbangwamedia' },
];

const inquiryTypes = [
  'Commentary Services',
  'Media Training',
  'MC & Event Hosting',
  'Voice-Over Work',
  'Media Consulting',
  'Other',
];

export const Contact = () => {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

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
              Get in Touch
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Let's Work Together
            </h1>
            <p className="text-xl text-neutral-400 leading-relaxed">
              Whether you're looking for professional commentary, media training, or event hosting, we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={method.title}
                  href={method.href}
                  className="group p-8 bg-neutral-50 rounded-2xl border border-neutral-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                      <Icon className="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-neutral-900 mb-1">
                        {method.title}
                      </h3>
                      <p className="text-neutral-600 text-sm mb-2">{method.description}</p>
                      <span className="text-primary-500 font-medium group-hover:underline">
                        {method.contact}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Social */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <div
              ref={formRef}
              className={`
                lg:col-span-3
                transition-all duration-700 ease-out
                ${formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <h2 className="font-display font-bold text-3xl text-neutral-900 mb-2">
                Send a Message
              </h2>
              <p className="text-neutral-600 mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-neutral-700 mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-neutral-900 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    required
                  >
                    <option value="">Select an option</option>
                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    placeholder="Tell us about your project or inquiry..."
                    required
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" icon={Send}>
                  Send Message
                </Button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              {/* Social Links */}
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 mb-8">
                <h3 className="font-display font-bold text-xl text-neutral-900 mb-6">
                  Connect on Social
                </h3>
                <div className="space-y-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-neutral-50 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
                          <Icon className="w-5 h-5 text-neutral-600 group-hover:text-primary-500 transition-colors" />
                        </div>
                        <div>
                          <div className="font-medium text-neutral-900">{social.label}</div>
                          <div className="text-sm text-neutral-500">{social.handle}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-neutral-400 ml-auto group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-neutral-900 rounded-2xl p-8 text-white">
                <h3 className="font-display font-bold text-xl mb-4">
                  Quick Response
                </h3>
                <p className="text-neutral-400 mb-6">
                  We typically respond to all inquiries within 24-48 hours.
                </p>
                <ul className="space-y-3">
                  {[
                    'Professional consultation',
                    'Custom training programs',
                    'Flexible scheduling',
                    'Global availability',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-neutral-300 text-sm">
                      <Check className="w-4 h-4 text-primary-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
