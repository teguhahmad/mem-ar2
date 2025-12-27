import { useState } from 'react';
import AdminLoginModal from './AdminLoginModal';
import AdminPage from './AdminPage';
import { Settings } from 'lucide-react';

interface FooterProps {
  onAdminClick?: () => void;
}

export default function Footer({ onAdminClick }: FooterProps) {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleAdminSuccess = () => {
    setIsAdminAuthenticated(true);
    setShowAdminLogin(false);
  };

  const handleAdminClose = () => {
    setIsAdminAuthenticated(false);
    setShowAdminLogin(false);
  };

  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-white mb-4">Affily</h3>
            <p className="text-sm">Platform AI tools terpadu untuk meningkatkan produktivitas Anda.</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Content Creator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Image Generator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Video Editor</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© {currentYear} Affily. All rights reserved.</p>
            <div className="flex gap-6 items-center">
              <a href="#" className="text-sm hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-sm hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-sm hover:text-white transition-colors">Instagram</a>
              <button
                onClick={() => setShowAdminLogin(true)}
                className="p-2 text-gray-500 hover:text-gray-300 transition-colors"
                title="Admin"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {showAdminLogin && (
        <AdminLoginModal
          onSuccess={handleAdminSuccess}
          onClose={handleAdminClose}
        />
      )}

      {isAdminAuthenticated && (
        <AdminPage
          isAuthenticated={isAdminAuthenticated}
          onClose={handleAdminClose}
        />
      )}
    </footer>
  );
}
