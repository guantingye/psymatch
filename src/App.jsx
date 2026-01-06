// src/App.jsx

import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import PageTransition from './components/PageTransition.jsx';
import ToastProvider from './components/ToastProvider.jsx';
import Home from './routes/Home.jsx';
import Therapists from './routes/Therapists.jsx';
import TherapistDetail from './routes/TherapistDetail.jsx';
import Assessment from './routes/Assessment.jsx';
import Dashboard from './routes/Dashboard.jsx';

export default function App() {
  return (
    <>
      <ToastProvider />
      <Layout>
        <Routes>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/therapists" element={<PageTransition><Therapists /></PageTransition>} />
          <Route path="/therapists/:id" element={<PageTransition><TherapistDetail /></PageTransition>} />
          <Route path="/assessment" element={<PageTransition><Assessment /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
        </Routes>
      </Layout>
    </>
  );
}