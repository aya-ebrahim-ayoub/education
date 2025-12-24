
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Courses from './pages/Courses';
import LessonDetail from './pages/LessonDetail';
import AdminDashboard from './pages/AdminDashboard';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<LessonDetail />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/about" element={<div className="p-20 text-center text-2xl font-bold">صفحة من نحن - قريباً</div>} />
        </Routes>
        <AIChatBot />
      </Layout>
    </Router>
  );
};

export default App;
