import { Routes, Route } from 'react-router';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import Navigation from '@/components/Navigation';
import Home from '@/pages/Home';

export default function App() {
  return (
    <SmoothScrollProvider>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </SmoothScrollProvider>
  );
}
