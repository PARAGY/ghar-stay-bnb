import { Globe, DollarSign, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h4 className="font-bold text-sm">Support</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Help Center</li>
              <li className="hover:underline cursor-pointer">GharStay Cover</li>
              <li className="hover:underline cursor-pointer">Anti-discrimination</li>
              <li className="hover:underline cursor-pointer">Disability support</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-sm">Hosting</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Host on GharStay</li>
              <li className="hover:underline cursor-pointer">GharStay Protection</li>
              <li className="hover:underline cursor-pointer">Hosting resources</li>
              <li className="hover:underline cursor-pointer">Community forum</li>
            </ul>
          </div>
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-[var(--primary)] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Ghar<span className="text-[var(--primary)]">Stay</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed mb-4">
              Experience the true essence of Indian hospitality. From Havelis in Jaipur to Houseboats in Kerala, stay in homes that tell a story.
            </p>
            <h4 className="font-bold text-sm mb-2">Follow Us</h4>
            <div className="flex gap-4">
              <Facebook size={20} className="cursor-pointer hover:text-[var(--primary)] transition" />
              <Twitter size={20} className="cursor-pointer hover:text-[var(--primary)] transition" />
              <Instagram size={20} className="cursor-pointer hover:text-[var(--primary)] transition" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex flex-wrap gap-2 justify-center">
            <span>© 2026 GharStay, Inc.</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Privacy</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Terms</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Sitemap</span>
          </div>
          <div className="flex items-center gap-6 font-semibold text-gray-900">
            <div className="flex items-center gap-2 cursor-pointer hover:underline">
              <Globe size={18} />
              <span>English (US)</span>
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:underline">
              <span className="font-bold">₹</span>
              <span>INR</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
