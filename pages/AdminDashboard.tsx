
import React, { useState } from 'react';
import { INITIAL_COURSES, GRADE_NAMES } from '../constants';
import { Course } from '../types';

const AdminDashboard: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [activeTab, setActiveTab] = useState<'courses' | 'students' | 'stats'>('stats');

  const handleDeleteCourse = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الكورس؟')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">لوحة تحكم المشرف</h1>
          <p className="text-gray-500">مرحباً بك مجدداً، إليك ملخص أداء المنصة.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
          <span>+</span> إضافة كورس جديد
        </button>
      </div>

      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
        {[
          { id: 'stats', name: 'إحصائيات المنصة', icon: '📊' },
          { id: 'courses', name: 'إدارة الكورسات', icon: '📚' },
          { id: 'students', name: 'قائمة الطلاب', icon: '👥' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-4 font-bold transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-indigo-400'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {activeTab === 'stats' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-indigo-500">
              <div className="text-gray-400 text-sm font-bold mb-1">إجمالي الإيرادات</div>
              <div className="text-2xl font-black">125,400 ج.م</div>
              <div className="text-green-500 text-xs mt-2 font-bold">+12% منذ الشهر الماضي</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-green-500">
              <div className="text-gray-400 text-sm font-bold mb-1">المشتركون النشطون</div>
              <div className="text-2xl font-black">15,200</div>
              <div className="text-green-500 text-xs mt-2 font-bold">+8% منذ الشهر الماضي</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-yellow-500">
              <div className="text-gray-400 text-sm font-bold mb-1">متوسط الوقت بالمنصة</div>
              <div className="text-2xl font-black">42 دقيقة</div>
              <div className="text-red-500 text-xs mt-2 font-bold">-2% منذ الشهر الماضي</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-purple-500">
              <div className="text-gray-400 text-sm font-bold mb-1">الكورسات المكتملة</div>
              <div className="text-2xl font-black">8,450</div>
              <div className="text-green-500 text-xs mt-2 font-bold">+25% منذ الشهر الماضي</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex items-center justify-center text-gray-400 italic">
            [رسم بياني لتطور عدد الطلاب عبر الشهور]
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-600 text-sm">الكورس</th>
                  <th className="px-6 py-4 font-bold text-gray-600 text-sm">الصف</th>
                  <th className="px-6 py-4 font-bold text-gray-600 text-sm">المدرس</th>
                  <th className="px-6 py-4 font-bold text-gray-600 text-sm">الطلاب</th>
                  <th className="px-6 py-4 font-bold text-gray-600 text-sm">الحالة</th>
                  <th className="px-6 py-4 font-bold text-gray-600 text-sm">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {courses.map(course => (
                  <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={course.thumbnail} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <div className="font-bold text-gray-900">{course.title}</div>
                          <div className="text-xs text-gray-500">{course.subject}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{GRADE_NAMES[course.grade]}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{course.instructor}</td>
                    <td className="px-6 py-4 text-sm font-bold text-indigo-600">{course.studentsCount}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-green-50 text-green-600 text-xs font-bold rounded">منشور</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleDeleteCourse(course.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center animate-in fade-in duration-500">
          <div className="text-6xl mb-4 opacity-20">👥</div>
          <h3 className="text-xl font-bold text-gray-900">إدارة الطلاب</h3>
          <p className="text-gray-500 mt-2">سيتم عرض قائمة الطلاب المسجلين وإمكانية حظرهم أو مراسلتهم هنا.</p>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
