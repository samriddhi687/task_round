
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Resources from './pages/Resources';
import Mentors from './pages/Mentors';
import Dashboard from './pages/Dashboard';
import Organiser from './pages/Organiser';

function Page({ title, description }) {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-purple-800">{title}</h1>
      <p className="mt-4 text-stone-600">{description}</p>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/organiser" element={<Organiser />} />
      </Routes>
    </BrowserRouter>
  );
}



