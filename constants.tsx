
import { Course } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: '1',
    title: 'الرياضيات - الجبر والهندسة',
    subject: 'الرياضيات',
    grade: '1st',
    instructor: 'أ/ محمد علي',
    description: 'دورة شاملة تغطي مفاهيم الجبر الأساسية ومبادئ الهندسة للمرحلة الإعدادية الأولى.',
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800',
    studentsCount: 1250,
    lessons: [
      { id: 'l1', title: 'مجموعة الأعداد النسبية', content: 'شرح مفصل للأعداد النسبية...', duration: '15:00' },
      { id: 'l2', title: 'مقارنة وترتيب الأعداد النسبية', content: 'كيفية المقارنة بين عددين...', duration: '12:30' }
    ]
  },
  {
    id: '2',
    title: 'العلوم - المادة وتركيبها',
    subject: 'العلوم',
    grade: '1st',
    instructor: 'د/ سارة حسن',
    description: 'رحلة استكشافية في عالم المادة، جزيئاتها وذراتها وتفاعلاتها الكيميائية.',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800',
    studentsCount: 890,
    lessons: [
      { id: 'l3', title: 'المادة وخصائصها', content: 'الكتلة والحجم والكثافة...', duration: '20:00' }
    ]
  },
  {
    id: '3',
    title: 'اللغة الإنجليزية - Grammar Mastery',
    subject: 'اللغة الإنجليزية',
    grade: '2nd',
    instructor: 'Mr. Ahmed Samy',
    description: 'احتراف قواعد اللغة الإنجليزية للصف الثاني الإعدادي بطريقة مبسطة.',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    studentsCount: 2100,
    lessons: [
      { id: 'l4', title: 'Present Simple vs continuous', content: 'Detailed usage of tenses...', duration: '18:45' }
    ]
  },
  {
    id: '4',
    title: 'الدراسات الاجتماعية - تاريخ مصر',
    subject: 'الدراسات الاجتماعية',
    grade: '3rd',
    instructor: 'أ/ محمود عثمان',
    description: 'تاريخ مصر الحديث والمعاصر بأسلوب شيق وممتع يسهل الحفظ والفهم.',
    thumbnail: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=800',
    studentsCount: 1540,
    lessons: [
      { id: 'l5', title: 'ثورة 1919', content: 'أحداث الثورة ونتائجها...', duration: '25:00' }
    ]
  }
];

export const GRADE_NAMES = {
  '1st': 'الصف الأول الإعدادي',
  '2nd': 'الصف الثاني الإعدادي',
  '3rd': 'الصف الثالث الإعدادي'
};
