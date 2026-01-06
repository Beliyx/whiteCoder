export type Language = 'KZ' | 'RU';

export type ScreenState = 
  | 'HOME' 
  | 'IIN_INPUT' 
  | 'DOCTOR_SELECTION' 
  | 'SUCCESS'
  | 'SEARCH_DOCTOR'
  | 'SERVICES';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  cabinet: string;
  time: string;
  image: string;
}

export interface Translation {
  welcome: string;
  subtitle: string;
  bookAppointment: string;
  bookByIIN: string;
  findDoctor: string;
  scheduleCabinet: string;
  services: string;
  priceList: string;
  enterIIN: string;
  back: string;
  next: string;
  selectDoctor: string;
  successTitle: string;
  successMessage: string;
  home: string;
  specialtyTherapist: string;
  specialtySurgeon: string;
  available: string;
}