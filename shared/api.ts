/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Application form payload and response types
 */
export interface ApplicationRequest {
  fullName: string;
  phone: string;
  age?: number;
  social?: string;
  gender?: "М" | "Ж";
  address?: string;
  education?: string;
  specialty?: string;
  yearIn?: string;
  yearOut?: string;
  store?: "store1" | "store2" | "store3" | "store4" | "store5" | "store6" | "store7" | "store8";
  position: "ОПП" | "Продавец" | "Кассир";
  experience?: "Да" | "Нет";
  hasExperience: boolean;
  experienceComment?: string;
  contactTime?: string;
}

export interface ApplicationResponse {
  ok: boolean;
  message: string;
}
