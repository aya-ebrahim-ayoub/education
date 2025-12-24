
export type Grade = '1st' | '2nd' | '3rd';

export interface Lesson {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  duration: string;
}

export interface Course {
  id: string;
  title: string;
  subject: string;
  grade: Grade;
  description: string;
  instructor: string;
  thumbnail: string;
  lessons: Lesson[];
  studentsCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  grade?: Grade;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
