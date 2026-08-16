import { Mail, Phone, MapPin } from 'lucide-react';

const ContactSection = () => {

  return (
    <section id="contact" className="w-full py-20 sm:py-24 bg-[#FFF0F5]/85 relative z-20 px-6 sm:px-8 lg:px-12 scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

        {/* Left Side: Contact details & Corporate Information */}
        <div className="lg:col-span-5 flex flex-col justify-between items-start text-left bg-white/10 border border-white/20 p-8 sm:p-10 rounded-3xl backdrop-blur-md shadow-sm">
          <div>
            <div className="flex items-center px-4 py-1.5 rounded-full bg-white/30 border border-white/40 shadow-sm text-gray-800 text-xs font-semibold tracking-wider uppercase mb-5 w-fit">
              <span>Book Consultation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-6 tracking-tight">
              Start Your Journey <br />
              <span className="text-gold-gradient font-playfair italic">With Racenza</span>
            </h2>

            <p className="font-inter text-sm sm:text-base text-gray-600 leading-relaxed mb-10">
              Ready to automate your workflows, scale your SaaS products, or build advanced artificial intelligence systems? Get in touch with our USA consulting team.
            </p>
          </div>

          {/* Quick contact list */}
          <div className="flex flex-col gap-6 w-full mt-4">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/30 border border-white/45 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                <Mail className="w-5 h-5 text-racenza-gold" />
              </div>
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 font-inter">Email us</span>
                <p className="font-inter text-sm font-semibold text-gray-700">info@racenza.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/30 border border-white/45 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                <Phone className="w-5 h-5 text-racenza-gold" />
              </div>
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 font-inter">Call us</span>
                <p className="font-inter text-sm font-semibold text-gray-700">1-800-815-1554</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white/30 border border-white/45 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                <MapPin className="w-5 h-5 text-racenza-gold" />
              </div>
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 font-inter">USA HQ</span>
                <p className="font-inter text-sm font-semibold text-gray-700">167 Madison Ave. Suite 205, New York, NY 10016</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Direct Email CTA Card */}
        <div className="lg:col-span-7 flex flex-col justify-center items-center text-center bg-white/20 border border-white/30 p-8 sm:p-12 rounded-3xl backdrop-blur-lg shadow-glass-glow relative overflow-hidden">
          
          <div className="w-16 h-16 rounded-2xl bg-racenza-gold/10 border border-racenza-gold/30 flex items-center justify-center mb-6 shadow-premium-glow">
            <Mail className="w-8 h-8 text-racenza-gold" />
          </div>

          <h3 className="font-playfair text-2xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Email Us Directly
          </h3>

          <p className="font-inter text-sm sm:text-base text-gray-600 max-w-md leading-relaxed mb-8">
            Have a project requirement or consultation query? Skip the forms and send your brief directly to our strategic leadership team.
          </p>

          <a
            href="mailto:info@racenza.com"
            className="btn-luxury-gold px-8 py-4 rounded-full text-base sm:text-lg font-bold flex items-center justify-center gap-3 shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <Mail className="w-5 h-5" />
            <span>info@racenza.com</span>
          </a>

          <p className="font-inter text-xs text-gray-500 mt-6">
            We usually respond to all corporate inquiries within 1 business hour.
          </p>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
