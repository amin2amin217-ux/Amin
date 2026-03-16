
import { Barber, Branch, Service } from './types';

export const BARBERS: Barber[] = [
  {
    id: '1',
    name: 'عبدالله',
    specialty: 'حلاق محترف - خبير كلاسيك',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1503910368127-b4428c7752d0?q=80&w=200&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: '2',
    name: 'أمين',
    specialty: 'خبير قصات - ستايل عصري',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=200&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: '3',
    name: 'عوض',
    specialty: 'أخصائي لحية - عناية فائقة',
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&h=200&auto=format&fit=crop',
    available: true,
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'wad-al-fadul',
    name: 'فرع قرية ود الفضل',
    location: 'الجزيرة، قرية ود الفضل، الشارع العام',
    description: 'الفرع الجديد المتميز بأحدث التجهيزات',
    imageUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'main',
    name: 'الفرع الرئيسي',
    location: 'وسط المدينة، شارع الجودة',
    description: 'عراقة الخدمة وجودة الأداء',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop',
  },
];

export const SERVICES: Service[] = [
  { id: 's1', name: 'حلاقة كبار', price: 5000, duration: 30, category: 'adult' },
  { id: 's2', name: 'حلاقة أطفال', price: 4000, duration: 20, category: 'child' },
  { id: 's3', name: 'تحديد لحية', price: 2000, duration: 15, category: 'adult' },
  { id: 's4', name: 'باقة العريس الملكية', price: 25000, duration: 120, category: 'groom' },
];
