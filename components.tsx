
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { COMPANY_LOGO_BASE64 } from './constants';
import { MapPin, Phone, Mail } from 'lucide-react';

// --- SVG Icons ---

const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);
const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.069l-1.289 4.715 4.849-1.282zM7.82 12.031c-.131-.42-.27-.42-.499-.42h-.14c-.23 0-.501.202-.691.472-.19.27-.729.866-.729 2.04 0 1.173.75 2.36 1.199 2.768.449.408 1.493 1.22 3.65 2.13.575.24 1.145.33 1.52.533.534.29 1.08.25 1.51.121.491-.15 1.428-1.134 1.66-1.986.232-.851.232-1.24.162-1.351-.07-.11-.231-.161-.499-.281-.271-.121-1.571-.971-1.81-1.071-.24-.1-.499-.15-.77.15-.27.301-.501.721-.7 1.071-.19.351-.351.401-.62.251-.271-.15-1.171-.571-2.251-1.661-.839-.84-1.379-1.631-1.5-1.981-.121-.351-.03-.501.12-1.071.151-.571.301-.721.42-1.071.12-.35.03-.571-.03-1.02z"/></svg>
);
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);
const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);
const GlobeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
);
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
);

// --- Header Component ---
export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = "px-4 py-2 rounded-md text-sm font-medium transition-colors";
  const activeLinkClass = "bg-blue-600 text-white";
  const inactiveLinkClass = "text-slate-700 hover:bg-blue-100 hover:text-blue-700";

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `${navLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`;

  const navLinks = (
    <>
      <NavLink to="/" className={getNavLinkClass}>الرئيسية</NavLink>
      <NavLink to="/services" className={getNavLinkClass}>خدماتنا</NavLink>
      <NavLink to="/portfolio" className={getNavLinkClass}>أعمالنا</NavLink>
      <NavLink to="/offers" className={getNavLinkClass}>العروض</NavLink>
      <NavLink to="/contact" className={getNavLinkClass}>تواصل معنا</NavLink>
    </>
  );

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-i-3">
              <img className="h-16 w-auto" src={COMPANY_LOGO_BASE64} alt="شعار شركة رسالة الإبداع" />
            </Link>
          </div>
          <div className="hidden md:block">
            <nav className="flex items-baseline space-i-4">
              {navLinks}
            </nav>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">فتح القائمة الرئيسية</span>
              {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <nav className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks}
          </nav>
        </div>
      )}
    </header>
  );
};

// --- Footer Component ---
export const Footer = () => {
    return (
      <footer className="bg-slate-800 text-white mt-16">
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
            <div>
              <h3 className="text-lg font-semibold text-orange-400">رسالة الإبداع</h3>
              <p className="mt-2 text-slate-300">للدعاية والإعلان والخدمات الإعلامية.</p>
               <div className="flex justify-center md:justify-start space-i-4 mt-4">
                <a href="https://wa.me/218914113848" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-green-400 transition-colors">
                  <WhatsAppIcon className="h-7 w-7" />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61561082334133" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-blue-500 transition-colors">
                  <FacebookIcon className="h-7 w-7" />
                </a>
                <a href="mailto:book202080@gmail.com" className="text-slate-300 hover:text-red-400 transition-colors">
                  <MailIcon className="h-7 w-7" />
                </a>
                 <a href="tel:+218925057343" className="text-slate-300 hover:text-blue-400 transition-colors">
                  <PhoneIcon className="h-6 w-6" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-400">روابط سريعة</h3>
              <ul className="mt-2 space-y-1">
                <li><Link to="/" className="hover:text-orange-400 transition-colors">الرئيسية</Link></li>
                <li><Link to="/services" className="hover:text-orange-400 transition-colors">خدماتنا</Link></li>
                <li><Link to="/portfolio" className="hover:text-orange-400 transition-colors">أعمالنا</Link></li>
                 <li><Link to="/offers" className="hover:text-orange-400 transition-colors">العروض</Link></li>
                <li><Link to="/contact" className="hover:text-orange-400 transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-400">تواصل معنا</h3>
              <ul className="mt-2 space-y-2 text-slate-300">
                  <li className="flex items-center justify-center md:justify-end">
                      <span>ليبيا - طرابلس - ابوسليم</span>
                      <MapPin className="h-5 w-5 ml-2 text-orange-400"/>
                  </li>
                  <li className="flex items-center justify-center md:justify-end" dir="ltr">
                      <span>+218 92 505 7343</span>
                       <Phone className="h-5 w-5 mr-2 text-orange-400"/>
                  </li>
                   <li className="flex items-center justify-center md:justify-end">
                      <span>book202080@gmail.com</span>
                      <Mail className="h-5 w-5 ml-2 text-orange-400"/>
                  </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; {new Date().getFullYear()} شركة رسالة الإبداع. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    );
  };


// --- Layout Component ---
export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

// --- Splash Screen Component ---
export const SplashScreen = () => {
    return (
        <div className="fixed inset-0 bg-slate-50 flex flex-col items-center justify-center z-50">
            <div className="animate-pulse">
                <img src={COMPANY_LOGO_BASE64} alt="شعار شركة رسالة الإبداع" className="h-48 w-auto" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-slate-700 mt-6">أهلاً بكم في رسالة الإبداع</h1>
            <p className="text-slate-500 mt-2">نصنع لكم الإبداع... انتظرونا قليلاً</p>
        </div>
    );
};