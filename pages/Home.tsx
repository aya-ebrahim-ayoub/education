
import React from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_COURSES, GRADE_NAMES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-700 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-right space-y-8">
              <h1 className="text-4xl sm:text-6xl font-black leading-tight">
                ابدأ رحلة <span className="text-yellow-400">التفوق</span> <br /> مع نوابغ المستقبل
              </h1>
              <p className="text-lg sm:text-xl text-indigo-100 max-w-xl">
                أول منصة تعليمية ذكية مخصصة لطلاب المرحلة الإعدادية في مصر، تجمع بين أقوى المعلمين وأحدث تقنيات الذكاء الاصطناعي.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/courses" className="px-8 py-4 bg-yellow-400 text-indigo-900 font-bold rounded-xl shadow-lg hover:bg-yellow-300 transition-all transform hover:-translate-y-1">
                  تصفح الكورسات
                </Link>
                <Link to="/about" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-xl hover:bg-white/20 transition-all">
                  تعرف علينا
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4 text-indigo-200 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  +15,000 طالب نشط
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  +200 درس تفاعلي
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-yellow-400/20 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
                alt="Student learning" 
                className="rounded-3xl shadow-2xl border-8 border-white/10 relative z-10 object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'طالب مسجل', value: '20K+' },
            { label: 'ساعة تعليمية', value: '1.5K' },
            { label: 'معلم خبير', value: '50+' },
            { label: 'نسبة النجاح', value: '98%' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm text-center border border-gray-100">
              <div className="text-3xl font-black text-indigo-600 mb-2">{stat.value}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">كورسات مختارة</h2>
            <p className="text-gray-500">ابدأ بأقوى الدورات التعليمية للمناهج المصرية</p>
          </div>
          <Link to="/courses" className="text-indigo-600 font-bold hover:underline">عرض الكل ←</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_COURSES.slice(0, 4).map((course) => (
            <div key={course.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="relative h-48">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                  {GRADE_NAMES[course.grade]}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <span className="text-indigo-600 text-sm font-bold bg-indigo-50 px-2 py-1 rounded">{course.subject}</span>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                  {course.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  {course.instructor}
                </div>
                <div className="pt-4 flex justify-between items-center border-t border-gray-50">
                  <div className="text-xs text-gray-400">
                    <span className="font-bold text-indigo-600">{course.studentsCount}</span> طالب
                  </div>
                  <Link to={`/course/${course.id}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-800">
                    التفاصيل
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Feature Promo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <div className="inline-block bg-white/10 backdrop-blur-md px-4 py-1 rounded-full text-yellow-400 text-sm font-bold">
                حصرياً في نوابغ المستقبل
              </div>
              <h2 className="text-3xl md:text-5xl font-black">المعلم الذكي <span className="text-indigo-400">Gemini</span> معك 24/7</h2>
              <p className="text-indigo-100 text-lg">
                لا تتوقف عند الصعاب. مساعدنا الذكي المدعوم بأحدث تقنيات جوجل متاح للإجابة على أسئلتك وشرح المسائل المعقدة في أي وقت.
              </p>
              <ul className="space-y-4 text-indigo-200">
                <li className="flex items-center gap-3">
                  <span className="text-yellow-400 font-bold">✓</span> شرح مبسط لأي درس في المنهج المصري
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-yellow-400 font-bold">✓</span> حل مسائل الرياضيات والعلوم خطوة بخطوة
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-yellow-400 font-bold">✓</span> مراجعة سريعة قبل الامتحانات النهائية
                </li>
              </ul>
            </div>
            <div className="flex justify-center relative">
               <div className="absolute inset-0 bg-indigo-400/20 blur-3xl rounded-full scale-75 animate-pulse"></div>
               <img 
                 src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800" 
                 alt="Future Technology" 
                 className="w-full max-w-md rounded-2xl shadow-2xl border border-white/10 relative z-10"
               />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
