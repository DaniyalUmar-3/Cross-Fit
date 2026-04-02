import { Link } from "react-router-dom";
import { Dumbbell, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-white mb-6 group">
              <Dumbbell className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
              <span className="font-heading text-2xl font-bold tracking-wider">CROSS<span className="text-primary"> FIT</span></span>
            </Link>
            <p className="text-gray-400 mb-6">
              Empowering beginners and busy professionals to build strength, confidence, and a healthier lifestyle through functional fitness.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-primary transition-colors">Programs</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link to="/results" className="text-gray-400 hover:text-primary transition-colors">Success Stories</Link></li>
              <li><Link to="/free-trial" className="text-gray-400 hover:text-primary transition-colors">Free Trial</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-6">Programs</h4>
            <ul className="space-y-4">
              <li><Link to="/programs" className="text-gray-400 hover:text-primary transition-colors">Beginner On-Ramp</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-primary transition-colors">Group CrossFit</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-primary transition-colors">Personal Training</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-primary transition-colors">Nutrition Coaching</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>123 Iron Street, Fitness District<br />Cityville, ST 12345</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@crossfit.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Cross Fit. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
