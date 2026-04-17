import Link from "next/link";
import { MessageCircle, Send, Camera, Share2, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Column */}
          <div>
            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold text-saylani-green">SAYLANI</span>
              <span className="ml-1 text-xs text-gray-500 uppercase">Welfare</span>
            </div>
            <p className="mb-6 leading-relaxed">
              Saylani Welfare Trust is working since 1999 to improve the lives of the less fortunate through education, healthcare, and social services.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-saylani-green transition-colors"><MessageCircle size={20} /></Link>
              <Link href="#" className="hover:text-saylani-green transition-colors"><Send size={20} /></Link>
              <Link href="#" className="hover:text-saylani-green transition-colors"><Camera size={20} /></Link>
              <Link href="#" className="hover:text-saylani-green transition-colors"><Share2 size={20} /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="hover:text-saylani-green transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Our Services</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">IT Courses</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Donation</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Popular Programs</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Web Development</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Mobile App Development</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Graphic Designing</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Digital Marketing</Link></li>
              <li><Link href="#" className="hover:text-saylani-green transition-colors">Cloud Computing</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-saylani-green shrink-0 mt-1" size={18} />
                <span>A-25, Bahadurabad Chowrangi, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-saylani-green shrink-0" size={18} />
                <span>(021) 111-729-526</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-saylani-green shrink-0" size={18} />
                <span>info@saylaniwelfare.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} Saylani Welfare International Trust. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
