
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_ITEMS, OFFERS } from './constants';
import type { PortfolioItem, OfferCategory } from './types';
import {
    PencilRuler as DesignsIcon,
    Printer as PrintingIcon,
    Clapperboard as VideoIcon,
    Sparkles as AnimationIcon,
    Megaphone as CampaignIcon,
    MessageSquareQuote as ConsultingIcon,
    ChevronRight,
    Building,
    MapPin,
    Mail,
    Phone,
    Award,
    Users,
    Sparkles
} from 'lucide-react';


const SERVICES = [
  { icon: DesignsIcon, title: 'التصاميم الإعلانية', description: 'نقدم حلول تصميم إبداعية تعكس هوية علامتك التجارية وتجذب انتباه جمهورك.' },
  { icon: PrintingIcon, title: 'الطباعة', description: 'خدمات طباعة عالية الجودة لجميع احتياجاتك من المواد الدعائية والمكتبية.' },
  { icon: VideoIcon, title: 'إنتاج الفيديو', description: 'إنتاج فيديوهات احترافية وموشن جرافيك لتعزيز رسالتك التسويقية بشكل فعال.' },
  { icon: AnimationIcon, title: 'الأنيميشن والرسوم المتحركة', description: 'نصنع شخصيات وقصصاً متحركة تترك أثراً دائماً في أذهان المشاهدين.' },
  { icon: CampaignIcon, title: 'إدارة الحملات الإعلانية', description: 'تخطيط وتنفيذ حملات إعلانية متكاملة عبر مختلف المنصات لتحقيق أفضل النتائج.' },
  { icon: ConsultingIcon, title: 'الاستشارات الإعلامية', description: 'نوفر استشارات متخصصة لبناء استراتيجيتك الإعلامية وتعزيز حضورك في السوق.' },
];


// --- Home Page ---
export const HomePage = () => {
    return (
      <div className="fade-in space-y-16 md:space-y-24">
        {/* Hero Section */}
        <section className="relative text-white text-center py-20 md:py-32 rounded-2xl overflow-hidden bg-gradient-to-tr from-blue-700 to-slate-900 shadow-2xl">
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="relative z-10 container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              نصنع الإبداع، ونروي قصة نجاحك
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-blue-100">
              في رسالة الإبداع، نحول أفكارك إلى واقع ملموس من خلال حلول إعلانية وتسويقية مبتكرة تترك بصمة مؤثرة.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/portfolio" 
                className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105"
              >
                شاهد أعمالنا
              </Link>
              <Link 
                to="/contact" 
                className="w-full sm:w-auto bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </section>
  
        {/* Why Choose Us Section */}
        <section className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">لماذا تختار رسالة الإبداع؟</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">نحن نجمع بين الخبرة، الشغف، والابتكار لتقديم أفضل النتائج.</p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-xl shadow-lg">
              <Award className="h-12 w-12 text-orange-500 mx-auto" />
              <h3 className="mt-4 text-2xl font-bold text-slate-800">جودة لا تضاهى</h3>
              <p className="mt-2 text-slate-600">نلتزم بأعلى معايير الجودة في كل تفاصيل عملنا، من الفكرة الأولية حتى التنفيذ النهائي.</p>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-lg">
              <Sparkles className="h-12 w-12 text-blue-600 mx-auto" />
              <h3 className="mt-4 text-2xl font-bold text-slate-800">حلول مبتكرة</h3>
              <p className="mt-2 text-slate-600">نقدم أفكاراً إبداعية تتجاوز المألوف وتساعدك على التميز في سوق تنافسي.</p>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-lg">
              <Users className="h-12 w-12 text-green-500 mx-auto" />
              <h3 className="mt-4 text-2xl font-bold text-slate-800">شراكة حقيقية</h3>
              <p className="mt-2 text-slate-600">نعتبر نجاحك نجاحاً لنا، ونعمل معك كشريك استراتيجي لتحقيق أهدافك.</p>
            </div>
          </div>
        </section>
  
        {/* Featured Services Section */}
        <section className="container mx-auto px-4">
          <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">خدماتنا المميزة</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">نقدم باقة متكاملة من الخدمات التي تلبي كافة احتياجاتك الإعلانية.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.slice(0, 4).map((service) => (
                  <div key={service.title} className="group flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                      <div className="flex-shrink-0 flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 group-hover:bg-orange-100 transition-colors mb-4">
                          <service.icon className="h-8 w-8 text-blue-600 group-hover:text-orange-500 transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800">{service.title}</h3>
                      <p className="mt-2 text-slate-500 text-sm flex-grow">{service.description}</p>
                      <Link to="/services" className="mt-4 text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                          اعرف المزيد &rarr;
                      </Link>
                  </div>
              ))}
          </div>
        </section>
  
        {/* Portfolio Preview Section */}
        <section className="container mx-auto px-4">
          <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">من إبداعاتنا</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">ألقِ نظرة على بعض أعمالنا التي تعكس شغفنا بالتميز.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PORTFOLIO_ITEMS.slice(0, 4).map(item => (
                  <div key={item.id} className="group bg-white rounded-xl shadow-lg overflow-hidden relative aspect-w-1 aspect-h-1">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col items-center justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="text-white text-lg font-bold text-center">{item.title}</h3>
                      </div>
                  </div>
              ))}
          </div>
          <div className="mt-10 text-center">
              <Link to="/portfolio" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                  استعراض كل الأعمال
              </Link>
          </div>
        </section>
      </div>
    );
  };

// --- Services Page ---
export const ServicesPage = () => {
  return (
    <div className="fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-800">خدماتنا</h1>
        <p className="mt-4 text-lg text-slate-600">نقدم مجموعة متكاملة من الحلول الإبداعية لدعم أعمالك.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6">
              <service.icon className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">{service.title}</h3>
            <p className="mt-4 text-slate-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Portfolio Page ---
const categories = [
  { key: 'all', name: 'الكل' },
  { key: 'designs', name: 'تصاميم' },
  { key: 'video', name: 'فيديو' },
  { key: 'animation', name: 'أنيميشن' },
  { key: 'printing', name: 'طباعة' },
];

export const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | PortfolioItem['category']>('all');

  // FIX: Corrected ternary operator syntax for filtering items.
  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-800">معرض أعمالنا</h1>
        <p className="mt-4 text-lg text-slate-600">نظرة على بعض من إبداعاتنا التي نفخر بها.</p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {categories.map(category => (
          <button
            key={category.key}
            onClick={() => setActiveCategory(category.key as any)}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
              activeCategory === category.key
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-blue-100'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="group bg-white rounded-xl shadow-lg overflow-hidden relative">
            <img src={item.imageUrl} alt={item.title} className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-white text-xl font-bold text-center p-4">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Offers Page ---
const offerCategories = [
    { key: 'all', name: 'الكل' },
    { key: 'designs', name: 'تصاميم' },
    { key: 'video', name: 'فيديو' },
    { key: 'social', name: 'تواصل اجتماعي' },
    { key: 'printing', name: 'طباعة' },
    { key: 'package', name: 'باقات' },
];

export const OffersPage = () => {
    const [activeCategory, setActiveCategory] = useState<'all' | OfferCategory>('all');

    const filteredOffers = activeCategory === 'all'
        ? OFFERS
        : OFFERS.filter(offer => offer.category === activeCategory);

    return (
      <div className="fade-in">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-800">العروض الخاصة</h1>
          <p className="mt-4 text-lg text-slate-600">استفد من عروضنا الحصرية المصممة خصيصاً لك.</p>
        </div>

        <div className="flex justify-center flex-wrap gap-2 mb-8">
            {offerCategories.map(category => (
            <button
                key={category.key}
                onClick={() => setActiveCategory(category.key as any)}
                className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeCategory === category.key
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-blue-100'
                }`}
            >
                {category.name}
            </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredOffers.length > 0 ? (
            filteredOffers.map((offer) => (
              <div key={offer.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
                <img src={offer.imageUrl} alt={offer.title} className="w-full h-56 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-800">{offer.title}</h3>
                  <p className="mt-4 text-slate-600 flex-grow">{offer.description}</p>
                  <Link to="/contact" className="mt-6 inline-block bg-orange-500 text-white text-center font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors self-start">
                    اطلب العرض الآن
                  </Link>
                </div>
              </div>
            ))
           ) : (
            <div className="col-span-full text-center py-12">
                <p className="text-slate-500 text-lg">لا توجد عروض في هذا القسم حالياً.</p>
            </div>
           )}
        </div>
      </div>
    );
};
  
// --- Contact Page ---
export const ContactPage = () => {
  return (
    <div className="fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-800">تواصل معنا</h1>
        <p className="mt-4 text-lg text-slate-600">نسعد دائماً باستقبال استفساراتكم واقتراحاتكم.</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">معلومات التواصل</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div className="mr-4">
                  <h3 className="font-semibold text-slate-700">مقرنا</h3>
                  <p className="text-slate-600">ليبيا - طرابلس - ابوسليم</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div className="mr-4">
                  <h3 className="font-semibold text-slate-700">الهاتف</h3>
                  <a href="tel:+218925057343" className="text-slate-600 hover:text-blue-600" dir="ltr">+218 92 505 7343</a>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div className="mr-4">
                  <h3 className="font-semibold text-slate-700">البريد الإلكتروني</h3>
                  <a href="mailto:book202080@gmail.com" className="text-slate-600 hover:text-blue-600">book202080@gmail.com</a>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t">
                 <h3 className="font-semibold text-slate-700 mb-3">أو تواصل مباشرة عبر:</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a href="https://wa.me/218914113848" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.069l-1.289 4.715 4.849-1.282zM7.82 12.031c-.131-.42-.27-.42-.499-.42h-.14c-.23 0-.501.202-.691.472-.19.27-.729.866-.729 2.04 0 1.173.75 2.36 1.199 2.768.449.408 1.493 1.22 3.65 2.13.575.24 1.145.33 1.52.533.534.29 1.08.25 1.51.121.491-.15 1.428-1.134 1.66-1.986.232-.851.232-1.24.162-1.351-.07-.11-.231-.161-.499-.281-.271-.121-1.571-.971-1.81-1.071-.24-.1-.499-.15-.77.15-.27.301-.501.721-.7 1.071-.19.351-.351.401-.62.251-.271-.15-1.171-.571-2.251-1.661-.839-.84-1.379-1.631-1.5-1.981-.121-.351-.03-.501.12-1.071.151-.571.301-.721.42-1.071.12-.35.03-.571-.03-1.02z"/></svg>
                        واتس آب
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=61561082334133" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-900 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                        فيسبوك
                    </a>
                 </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">أرسل لنا رسالة</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">الاسم</label>
                <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">البريد الإلكتروني</label>
                <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">رسالتك</label>
                <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                  إرسال
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};