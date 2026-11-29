// Change this (or read it from your bundler's env) for staging/production.
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const PROFILE_STORAGE_KEY = 'verdant_user_profile';

// WhatsApp Business number with country code and no "+" or spaces (e.g. 919876543210).
// TODO: replace with your real number.
export const WHATSAPP_NUMBER = '919999999999';
export const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
// WhatsApp glyph (24x24 viewBox) used by the chat button, cart button and product link
export const WHATSAPP_ICON_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

export const LOCALITIES = [
  'Gachibowli',
  'Hitec City',
  'Jubilee Hills',
  'Banjara Hills',
  'Madhapur',
  'Kondapur',
  'Kukatpally',
  'Secunderabad'
];

export const BOX_CAPACITIES = {
  petite: { count: 3, price: 349, name: 'Hyderabad Small Family Box' },
  pro: { count: 5, price: 549, name: 'Ayur-Vitality Pro Box' },
  chef: { count: 8, price: 799, name: 'Gourmet Kitchen Reserve' }
};

export const BOX_FREQUENCY_DISCOUNT = { weekly: 0.85, biweekly: 0.9 };

export const COUPONS = {
  HYD15: { rate: 0.15, minSubtotal: 0, label: '15% OFF' },
  MORNING20: { rate: 0.2, minSubtotal: 299, label: '20% OFF' }
};

export const FREE_SHIPPING_THRESHOLD = 399;
export const SHIPPING_FEE = 49;

export const DEFAULT_PROFILE = {
  name: 'Guest Customer',
  email: 'guest@verdant.local',
  phone: '',
  street: '',
  locality: 'Gachibowli',
  pincode: '500032',
  deliverySlot: 'morning_6_30_to_9_00',
  dietaryFocus: 'High Plant Protein & Gut Vitality',
  memberTier: 'Guest Explorer'
};

export const DEMO_PROFILE = {
  name: 'Sravan Kumar',
  email: 'sravan.k@hyderabadbio.in',
  phone: '9876543210',
  street: 'Flat 402, Green Meadows, Financial District Road',
  locality: 'Gachibowli',
  pincode: '500032',
  deliverySlot: 'morning_6_30_to_9_00',
  dietaryFocus: 'High Plant Protein & Gut Vitality',
  memberTier: 'Greenhouse Resident (Daily Harvest)'
};

export const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'box-builder', label: 'Weekly Boxes' },
  { id: 'health', label: 'Health Match' },
  { id: 'farm', label: 'Growing Biology' },
  { id: 'about', label: 'About Us' }
];