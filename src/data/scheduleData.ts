import { ScheduleItem } from '../types';

export const scheduleData: ScheduleItem[] = [
  // Пн
  { id: 'mon-1', day: 'Пн', time: '10:00', programTitle: 'Растяжка при свечах', coachName: 'Диана', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 4 },
  { id: 'mon-2', day: 'Пн', time: '18:30', programTitle: 'Воздушная гимнастика (полотна и кольцо)', coachName: 'Инна', level: 'Общая группа', room: 'Высокий Зал (6м)', spotsLeft: 2 },
  { id: 'mon-3', day: 'Пн', time: '19:30', programTitle: 'Pole Dance Sport', coachName: 'Диана', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 1 },
  { id: 'mon-4', day: 'Пн', time: '20:30', programTitle: 'Jazz-Funk хореография', coachName: 'Леся', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 5 },
  
  // Вт
  { id: 'tue-1', day: 'Вт', time: '10:00', programTitle: 'Растяжка при свечах', coachName: 'Диана', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 6 },
  { id: 'tue-2', day: 'Вт', time: '16:30', programTitle: 'Детская воздушная гимнастика (6-16 лет)', coachName: 'Инна', level: 'Дети и подростки', room: 'Высокий Зал (6м)', spotsLeft: 3 },
  { id: 'tue-3', day: 'Вт', time: '18:30', programTitle: 'Hip-Hop & Urban Grooves', coachName: 'Леся', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 4 },
  { id: 'tue-4', day: 'Вт', time: '20:00', programTitle: 'Стрип-пластика (High Heels)', coachName: 'Леся', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 2 },

  // Ср
  { id: 'wed-1', day: 'Ср', time: '10:00', programTitle: 'Растяжка при свечах', coachName: 'Диана', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 5 },
  { id: 'wed-2', day: 'Ср', time: '18:30', programTitle: 'Pole Dance Exotic', coachName: 'Диана', level: 'Продвинутые', room: 'Зал Прана', spotsLeft: 2 },
  { id: 'wed-3', day: 'Ср', time: '19:30', programTitle: 'Воздушная гимнастика (полотна и кольцо)', coachName: 'Инна', level: 'Для начинающих', room: 'Высокий Зал (6м)', spotsLeft: 3 },
  { id: 'wed-4', day: 'Ср', time: '20:30', programTitle: 'Контемпорари (Contemporary)', coachName: 'Инна', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 4 },

  // Чт
  { id: 'thu-1', day: 'Чт', time: '10:00', programTitle: 'Растяжка при свечах', coachName: 'Диана', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 5 },
  { id: 'thu-2', day: 'Чт', time: '16:30', programTitle: 'Детская воздушная гимнастика (6-16 лет)', coachName: 'Инна', level: 'Дети и подростки', room: 'Высокий Зал (6м)', spotsLeft: 1 },
  { id: 'thu-3', day: 'Чт', time: '19:00', programTitle: 'Jazz-Funk хореография', coachName: 'Леся', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 4 },
  { id: 'thu-4', day: 'Чт', time: '20:00', programTitle: 'Стрип-пластика (High Heels)', coachName: 'Леся', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 2 },

  // Пт
  { id: 'fri-1', day: 'Пт', time: '10:00', programTitle: 'Растяжка при свечах', coachName: 'Диана', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 4 },
  { id: 'fri-2', day: 'Пт', time: '18:00', programTitle: 'Акробатика и стойки на руках', coachName: 'Диана', level: 'Средний уровень', room: 'Зал Прана', spotsLeft: 3 },
  { id: 'fri-3', day: 'Пт', time: '19:00', programTitle: 'Pole Dance Sport', coachName: 'Диана', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 2 },
  { id: 'fri-4', day: 'Пт', time: '20:15', programTitle: 'Растяжка при свечах (Вечерний релакс)', coachName: 'Диана', level: 'Общая группа', room: 'Зал Прана', spotsLeft: 5 },

  // Сб
  { id: 'sat-1', day: 'Сб', time: '11:00', programTitle: 'Детская воздушная гимнастика', coachName: 'Инна', level: 'Дети и подростки', room: 'Высокий Зал (6м)', spotsLeft: 2 },
  { id: 'sat-2', day: 'Сб', time: '12:00', programTitle: 'Воздушная гимнастика (полотна и кольцо)', coachName: 'Инна', level: 'Общая группа', room: 'Высокий Зал (6м)', spotsLeft: 3 },
  { id: 'sat-3', day: 'Сб', time: '14:00', programTitle: 'Контемпорари (Contemporary)', coachName: 'Инна', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 6 },
  { id: 'sat-4', day: 'Сб', time: '16:00', programTitle: 'Hip-Hop & Urban Grooves', coachName: 'Леся', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 4 },

  // Вс
  { id: 'sun-1', day: 'Вс', time: '11:00', programTitle: 'Растяжка при свечах', coachName: 'Диана', level: 'Для начинающих', room: 'Зал Прана', spotsLeft: 5 },
  { id: 'sun-2', day: 'Вс', time: '13:00', programTitle: 'Акробатика и стойки на руках', coachName: 'Диана', level: 'Общая группа', room: 'Зал Прана', spotsLeft: 4 },
  { id: 'sun-3', day: 'Вс', time: '16:00', programTitle: 'Стрип-пластика (Спецкурс хореографии)', coachName: 'Леся', level: 'Любой уровень', room: 'Зал Прана', spotsLeft: 1 }
];

export const galleryImages = [
  { id: '1', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80', caption: 'Зал воздушной гимнастики с потолками 6 метров', category: 'Воздух' },
  { id: '2', url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80', caption: 'Практика стрип-пластики и High Heels', category: 'Танцы' },
  { id: '3', url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80', caption: 'Растяжка при свечах в атмосфере релакса', category: 'Атмосфера' },
  { id: '4', url: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1000&q=80', caption: 'Импровизация в стиле Контемп', category: 'Танцы' },
  { id: '5', url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80', caption: 'Детская воздушная гимнастика (полотна)', category: 'Дети' },
  { id: '6', url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80', caption: 'Студийный свет для съемки видеоклипов', category: 'Атмосфера' }
];
