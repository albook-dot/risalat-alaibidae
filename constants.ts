
import type { PortfolioItem, Offer } from './types';

export const COMPANY_LOGO_BASE64 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiByeD0iNjAiIGZpbGw9IiNGRkZGRkYiLz4KPHBhdGggZD0iTTE1OS4yNzEgMTM5Ljc1SDI3My40MzFDMzA1Ljg4MSAxMzkuNzUgMzMyLjExMSAxNTIuMTIgMzMyLjExMSAxODQuMjVDMzMyLjExMSAyMDkuMTMgMzEzLjM2MSAyMjQuMjUgMjg5Ljg0MSAyMjQuMjVIMjE1LjExMVYzNzEuNzVIMTU5LjI3MVYxMzkuNzVaIiBmaWxsPSIjMjU2M0VCIi8+CjxwYXRoIGQ9Ik0yMTUuMTExIDIyNC4yNUwzNTIuNTIxIDM3MS43NUgyOTEuMjQxTDIxNS4xMTEgMjg4LjVWMjI0LjI1WiIgZmlsbD0iI0Y5NzMxNiIvPgo8L3N2Zz4=";

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, title: 'تصميم هوية بصرية', category: 'designs', imageUrl: 'https://picsum.photos/seed/design1/600/400' },
  { id: 2, title: 'فيديو موشن جرافيك', category: 'video', imageUrl: 'https://picsum.photos/seed/video1/600/400' },
  { id: 3, title: 'تصميم شخصيات كرتونية', category: 'animation', imageUrl: 'https://picsum.photos/seed/anim1/600/400' },
  { id: 4, title: 'طباعة بروشورات', category: 'printing', imageUrl: 'https://picsum.photos/seed/print1/600/400' },
  { id: 5, title: 'تصميم شعار احترافي', category: 'designs', imageUrl: 'https://picsum.photos/seed/design2/600/400' },
  { id: 6, title: 'إدارة حملة إعلانية', category: 'video', imageUrl: 'https://picsum.photos/seed/video2/600/400' },
  { id: 7, title: 'طباعة كروت شخصية', category: 'printing', imageUrl: 'https://picsum.photos/seed/print2/600/400' },
  { id: 8, title: 'رسوم متحركة قصيرة', category: 'animation', imageUrl: 'https://picsum.photos/seed/anim2/600/400' },
];

export const OFFERS: Offer[] = [
    { id: 1, title: 'خصم 20% على باقات الهوية البصرية', description: 'احصل على تصميم هوية بصرية كاملة لشركتك بخصم خاص لفترة محدودة.', imageUrl: 'https://picsum.photos/seed/offer1/600/400', category: 'designs' },
    { id: 2, title: 'عرض إنتاج الفيديو', description: 'فيديو موشن جرافيك احترافي لدقيقتين بسعر دقيقة واحدة فقط!', imageUrl: 'https://picsum.photos/seed/offer2/600/400', category: 'video' },
    { id: 3, title: 'باقة إدارة التواصل الاجتماعي', description: 'إدارة كاملة لحساباتك على مواقع التواصل الاجتماعي لمدة شهر مع تصميمين مجانيين.', imageUrl: 'https://picsum.photos/seed/offer3/600/400', category: 'social' },
    { id: 4, title: 'خصم 15% على المطبوعات', description: 'خصم خاص على جميع أنواع المطبوعات الورقية والبنرات لأول طلب.', imageUrl: 'https://picsum.photos/seed/offer4/600/400', category: 'printing' },
    { id: 5, title: 'باقة الشركات الناشئة', description: 'باقة متكاملة تشمل تصميم الشعار والهوية البصرية وإدارة حسابات التواصل الاجتماعي بسعر تنافسي.', imageUrl: 'https://picsum.photos/seed/offer5/600/400', category: 'package' },
];