export interface Program {
  id: string;
  title: string;
  category: 'aerial' | 'dance' | 'fitness' | 'kids';
  shortDescription: string;
  fullDescription: string;
  difficulty: string;
  duration: string;
  calories?: string;
  image: string;
  benefits: string[];
  scheduleHints: string[];
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  personalStyle: string;
  quote: string;
  image: string;
  instagram: string;
  directions: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  program: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: string;
  subtext: string;
  classesCount: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

export interface ScheduleItem {
  id: string;
  day: 'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Вс';
  time: string;
  programTitle: string;
  coachName: string;
  level: string;
  room: string;
  spotsLeft: number;
}

export interface BookingFormData {
  name: string;
  phone: string;
  programId: string;
  ageGroup: string;
  preferredDate?: string;
  comment?: string;
}
