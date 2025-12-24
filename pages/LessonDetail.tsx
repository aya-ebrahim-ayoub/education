
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { INITIAL_COURSES } from '../constants';

const LessonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const course = INITIAL_COURSES.find(c => c.id === id);
  const [activeLessonId, setActiveLessonId] = useState(course?.lessons[0]?.id);

  if (!course) {
    return <div className="p-20 text-center text-2xl font-bold">عذراً، الكورس غير موجود!</div>;
  }

  const activeLesson = course.lessons.find(l => l.id === activeLessonId);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/courses" className="hover:text-indigo-600">الكورسات</Link>
            <span>/</span>
            <span className="font-medium text-gray-900">{course.title}</span>
          </nav>

          <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900 group">
                <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white text-3xl cursor-pointer hover:scale-110 transition-transform">
                   ▶
                </div>
                <div className="absolute bottom-6 right-6 text-white bg-black/50 px-3 py-1 rounded text-sm">
                    {activeLesson?.duration}
                </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
            <h1 className="text-2xl font-black text-gray-900">{activeLesson?.title}</h1>
            <div className="flex items-center gap-4 py-2 border-y border-gray-50">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="font-bold text-indigo-600">المدرس:</span> {course.instructor}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="font-bold text-indigo-600">المادة:</span> {course.subject}
                </div>
            </div>
            <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed pt-4">
              {activeLesson?.content}
              <p className="mt-4">
                هذا النص تجريبي لشرح الدرس. في النظام الفعلي، سيحتوي هذا المكان على شرح كامل ومفصل يتضمن الصور والجداول والتمارين التفاعلية المتعلقة بموضوع {activeLesson?.title}.
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar - Lessons List */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100">
              <h3 className="font-bold text-lg text-gray-900">محتوى الكورس</h3>
              <p className="text-xs text-gray-500 mt-1">{course.lessons.length} دروس مجانية متاحة الآن</p>
            </div>
            <div className="divide-y divide-gray-100">
              {course.lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-right p-4 flex items-start gap-4 transition-colors ${
                    activeLessonId === lesson.id ? 'bg-indigo-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    activeLessonId === lesson.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-grow">
                    <div className={`font-bold text-sm ${activeLessonId === lesson.id ? 'text-indigo-900' : 'text-gray-700'}`}>
                      {lesson.title}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{lesson.duration} دقيقة</div>
                  </div>
                  {activeLessonId === lesson.id && (
                    <div className="text-indigo-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Instructor Card */}
          <div className="bg-indigo-600 rounded-3xl p-6 text-white space-y-4">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">👨‍🏫</div>
                <div>
                    <div className="font-bold">المدرس القائم بالشرح</div>
                    <div className="text-indigo-200 text-sm">{course.instructor}</div>
                </div>
             </div>
             <p className="text-sm text-indigo-100 italic">"طريقتي في التدريس تعتمد على الفهم وليس الحفظ، نستخدم أدوات بصرية لتبسيط كل المفاهيم."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonDetail;
