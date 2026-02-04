import { Link } from 'react-router-dom';
import { Apple, Flame, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer data-testid="main-footer" className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                <Apple className="w-6 h-6 text-primary" />
                <Flame className="w-5 h-5 text-red-400 -ml-1" />
              </div>
              <span className="font-bold text-lg text-white">FHUCeD</span>
            </Link>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              The Five Hides Union of Cider Drinkers — where Somerset apples meet Indian spice. 
              Celebrating the unlikely but delicious union since 2019.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/apples" data-testid="footer-apples" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  Apple Varieties
                </Link>
              </li>
              <li>
                <Link to="/cider-making" data-testid="footer-cider-making" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  Cider Making
                </Link>
              </li>
              <li>
                <Link to="/curries" data-testid="footer-curries" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  Curry Guide
                </Link>
              </li>
              <li>
                <Link to="/pairings" data-testid="footer-pairings" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  Pairings
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-white mb-4">The Union</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" data-testid="footer-about" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" data-testid="footer-contact" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <span className="text-sm text-secondary-foreground/80">
                  Membership Enquiries
                </span>
              </li>
              <li>
                <span className="text-sm text-secondary-foreground/80">
                  Events Calendar
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Find Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary" />
                <span className="text-sm text-secondary-foreground/80">
                  The Old Pressing House<br />
                  Wickham, Hampshire<br />
                  SO32 2PF
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:enquiries@fhuced.org.uk" className="text-sm text-secondary-foreground/80 hover:text-white transition-colors">
                  enquiries@fhuced.org.uk
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm text-secondary-foreground/80">
                  01329 834 271
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-secondary-foreground/60">
              © {new Date().getFullYear()} Five Hides Union of Cider Drinkers. All rights reserved.
            </p>
            <p className="text-xs text-secondary-foreground/60">
              "In cider and curry, we trust" — FHUCeD Motto, est. 2019
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
