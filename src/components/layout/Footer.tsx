import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-charcoal-light/20">
        <div className="luxury-container py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-serif text-2xl md:text-3xl mb-4 text-gold-light">
              Join Our Exclusive Circle
            </h3>
            <p className="font-elegant text-muted-foreground mb-6 text-lg">
              Be the first to know about new collections, exclusive offers, and styling tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-transparent border border-charcoal-light/30 text-background placeholder:text-muted-foreground font-elegant tracking-wide focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gold text-foreground font-elegant tracking-widest uppercase text-sm hover:bg-gold-light transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="luxury-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl tracking-widest gold-gradient-text mb-6">
              LUMIÈRE
            </h2>
            <p className="font-elegant text-muted-foreground leading-relaxed mb-6">
              Crafting timeless elegance with premium 1-gram gold coated jewelry. 
              Each piece tells a story of luxury, tradition, and modern sophistication.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-charcoal-light/30 hover:border-gold hover:text-gold transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-charcoal-light/30 hover:border-gold hover:text-gold transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-charcoal-light/30 hover:border-gold hover:text-gold transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg tracking-wider mb-6 text-gold-light">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Shop', 'New Arrivals', 'Collections', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to="#" 
                    className="font-elegant text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-serif text-lg tracking-wider mb-6 text-gold-light">Collections</h4>
            <ul className="space-y-3">
              {['Wedding Collection', 'Everyday Elegance', 'For Him', 'For Her', 'Festival Special'].map((link) => (
                <li key={link}>
                  <Link 
                    to="#" 
                    className="font-elegant text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg tracking-wider mb-6 text-gold-light">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <span className="font-elegant text-muted-foreground">
                  123 Jewelers Lane, Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="font-elegant text-muted-foreground">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="font-elegant text-muted-foreground">hello@lumiere.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-light/20">
        <div className="luxury-container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
            <p className="font-elegant text-sm text-muted-foreground">
              © 2024 Lumière Jewelry. All rights reserved.
            </p>
            <div className="flex gap-6 font-elegant text-sm text-muted-foreground">
              <Link to="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-gold transition-colors">Terms of Service</Link>
              <Link to="#" className="hover:text-gold transition-colors">Shipping & Returns</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
