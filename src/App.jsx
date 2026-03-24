import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import GenericPage from './pages/GenericPage';
import { siteData } from './data/siteData';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact-us" element={<ContactUs />} />

          {/* Study Abroad */}
          <Route path="/study-in-canada" element={<GenericPage data={siteData.genericPages['study-in-canada']} />} />
          <Route path="/study-in-australia" element={<GenericPage data={siteData.genericPages['study-in-australia']} />} />
          <Route path="/study-in-uk" element={<GenericPage data={siteData.genericPages['study-in-uk']} />} />
          <Route path="/study-in-germany" element={<GenericPage data={siteData.genericPages['study-in-germany']} />} />
          <Route path="/study-in-usa" element={<GenericPage data={siteData.genericPages['study-in-usa']} />} />
          <Route path="/study-in-new-zealand" element={<GenericPage data={siteData.genericPages['study-in-new-zealand']} />} />

          {/* Jobs Abroad */}
          <Route path="/jobs-in-canada" element={<GenericPage data={siteData.genericPages['jobs-in-canada']} />} />
          <Route path="/jobs-in-australia" element={<GenericPage data={siteData.genericPages['jobs-in-australia']} />} />
          <Route path="/jobs-in-uk" element={<GenericPage data={siteData.genericPages['jobs-in-uk']} />} />
          <Route path="/jobs-in-usa" element={<GenericPage data={siteData.genericPages['jobs-in-usa']} />} />
          <Route path="/jobs-in-new-zealand" element={<GenericPage data={siteData.genericPages['jobs-in-new-zealand']} />} />
          <Route path="/jobs-in-germany" element={<GenericPage data={siteData.genericPages['jobs-in-germany']} />} />

          {/* Life In */}
          <Route path="/life-in-australia" element={<GenericPage data={siteData.genericPages['life-in-australia']} />} />
          <Route path="/life-in-canada" element={<GenericPage data={siteData.genericPages['life-in-canada']} />} />
          <Route path="/life-in-uk" element={<GenericPage data={siteData.genericPages['life-in-uk']} />} />
          <Route path="/life-in-usa" element={<GenericPage data={siteData.genericPages['life-in-usa']} />} />
          <Route path="/life-in-new-zealand" element={<GenericPage data={siteData.genericPages['life-in-new-zealand']} />} />
          <Route path="/life-in-germany" element={<GenericPage data={siteData.genericPages['life-in-germany']} />} />

          {/* Learn English */}
          <Route path="/ielts-academic" element={<GenericPage data={siteData.genericPages['ielts-coaching']} />} />
          <Route path="/ielts-general" element={<GenericPage data={siteData.genericPages['ielts-general']} />} />
          <Route path="/pte-academic" element={<GenericPage data={siteData.genericPages['pte-coaching']} />} />
          <Route path="/spoken-english" element={<GenericPage data={siteData.genericPages['spoken-english']} />} />
          <Route path="/duolingo-det" element={<GenericPage data={siteData.genericPages['duolingo-det']} />} />
          <Route path="/celpip" element={<GenericPage data={siteData.genericPages['celpip']} />} />

          {/* Career Assessment */}
          <Route path="/dmit-test" element={<GenericPage data={siteData.genericPages['dmit-test']} />} />
          <Route path="/psychometrics-test" element={<GenericPage data={siteData.genericPages['psychometrics-test']} />} />

          {/* French Language */}
          <Route path="/french-language" element={<GenericPage data={siteData.genericPages['french-language']} />} />

          {/* Catch-all */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
