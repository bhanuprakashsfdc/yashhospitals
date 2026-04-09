import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Specialists from './pages/Specialists';
import OurStory from './pages/OurStory';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/specialists" element={<Specialists />} />
          <Route path="/our-story" element={<OurStory />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;