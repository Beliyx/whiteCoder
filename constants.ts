import { Doctor, Translation } from './types';

export const TRANSLATIONS: Record<'KZ' | 'RU', Translation> = {
  KZ: {
    welcome: "Сәлеметсіз бе! Мен Виртуалды көмекшімін.",
    subtitle: "Экраны басыңыз немесе сұрағыңызды қойыңыз",
    bookAppointment: "Дәрігерге жазылу",
    bookByIIN: "ЖСН бойынша",
    findDoctor: "Дәрігерді іздеу",
    scheduleCabinet: "Кесте және кабинет",
    services: "Қызметтер және бағалар",
    priceList: "Дайындық және баға",
    enterIIN: "ЖСН енгізіңіз",
    back: "Артқа",
    next: "Жалғастыру",
    selectDoctor: "Дәрігерді таңдаңыз",
    successTitle: "Сіз жазылдыңыз!",
    successMessage: "Талон SMS арқылы жіберілді",
    home: "Басты бет",
    specialtyTherapist: "Терапевт",
    specialtySurgeon: "Хирург",
    available: "Қолжетімді",
  },
  RU: {
    welcome: "Здравствуйте! Я ваш Виртуальный помощник.",
    subtitle: "Нажмите на экран или задайте вопрос",
    bookAppointment: "Записаться к врачу",
    bookByIIN: "По ИИН",
    findDoctor: "Найти врача",
    scheduleCabinet: "График и кабинет",
    services: "Услуги и Цены",
    priceList: "Подготовка и прайс",
    enterIIN: "Введите ИИН",
    back: "Назад",
    next: "Далее",
    selectDoctor: "Выберите врача",
    successTitle: "Вы записаны!",
    successMessage: "Талон отправлен в SMS",
    home: "На главную",
    specialtyTherapist: "Терапевт",
    specialtySurgeon: "Хирург",
    available: "Доступно",
  }
};

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Alimova',
    specialty: 'specialtyTherapist',
    cabinet: '102',
    time: '14:00 - 18:00',
    image: 'https://picsum.photos/200/200?random=1',
  },
  {
    id: '2',
    name: 'Dr. Ruslan Kenesov',
    specialty: 'specialtySurgeon',
    cabinet: '205',
    time: '09:00 - 13:00',
    image: 'https://picsum.photos/200/200?random=2',
  },
  {
    id: '3',
    name: 'Dr. Elena Kim',
    specialty: 'specialtyTherapist',
    cabinet: '104',
    time: '08:00 - 12:00',
    image: 'https://picsum.photos/200/200?random=3',
  },
  {
    id: '4',
    name: 'Dr. Azamat Ospanov',
    specialty: 'specialtySurgeon',
    cabinet: '206',
    time: '13:00 - 17:00',
    image: 'https://picsum.photos/200/200?random=4',
  }
];