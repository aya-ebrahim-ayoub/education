
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_COURSES, GRADE_NAMES } from '../constants';
import { Grade } from '../types';

const Courses: React.FC = () => {
  const [activeGrade, setActiveGrade] = useState<Grade | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = INITIAL_COURSES.filter(course => {
    const matchesGrade = activeGrade === 'all' || course.grade === activeGrade;
    const matchesSearch = course.title.includes(searchQuery) || course.subject.includes(searchQuery);
    return matchesGrade && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-gray-900">مكتبة الكورسات</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          اختر صفك الدراسي وابدأ رحلة التعلم. نوفر لك كافة المواد بأسلوب شيق ومبسط.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveGrade('all')}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${activeGrade === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            الكل
          </button>
          {(['1st', '2nd', '3rd'] as Grade[]).map(grade => (
            <button
              key={grade}
              onClick={() => setActiveGrade(grade)}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${activeGrade === grade ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {GRADE_NAMES[grade]}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="ابحث عن مادة أو كورس..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <svg className="absolute top-1/2 right-4 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="relative h-48">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur shadow text-indigo-600 text-xs px-2 py-1 rounded-full font-bold">
                  {GRADE_NAMES[course.grade]}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-indigo-600 text-sm font-bold bg-indigo-50 px-2 py-1 rounded">{course.subject}</span>
                  <div className="flex items-center text-yellow-400 text-xs font-bold">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                    4.9
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2 min-h-[3.5rem]">
                  {course.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {course.instructor[0]}
                  </div>
                  {course.instructor}
                </div>
                <div className="pt-4 flex justify-between items-center border-t border-gray-100">
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {course.lessons.length} دروس
                  </div>
                  <Link to={`/course/${course.id}`} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
                    اشترك الآن
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="text-6xl">🔍</div>
            <h3 className="text-xl font-bold text-gray-900">لا توجد نتائج بحث مطابقة</h3>
            <p className="text-gray-500">حاول تغيير الفلاتر أو كلمات البحث.</p>
            <button onClick={() => { setActiveGrade('all'); setSearchQuery(''); }} className="text-indigo-600 font-bold hover:underline">
              إعادة تعيين البحث
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
