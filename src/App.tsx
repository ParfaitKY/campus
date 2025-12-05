import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DocumentsProvider } from './context/DocumentsContext';
import { Home } from './routes/Home';
import { Buy } from './routes/Buy';
import { Upload } from './routes/Upload';
import { Document } from './routes/Document';
import { Checkout } from './routes/Checkout';
import { About } from './routes/About';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <DocumentsProvider>
      <Router>
        <div className="flex min-h-screen flex-col bg-gray-50 font-sans text-gray-900">
          <Navbar />
          <main className="flex-1 pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/buy" element={<Buy />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/about" element={<About />} />
              <Route path="/document/:id" element={<Document />} />
              <Route path="/checkout/:id" element={<Checkout />} />
              <Route path="/checkout/subscription" element={<Checkout />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DocumentsProvider>
  );
};

export default App;
