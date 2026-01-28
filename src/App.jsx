import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { Home, About, Services, MediaTraining, Blog, Contact } from './pages';
import NotFoundPage from './pages/not-found';
import BlogPost from './pages/BlogPost';
import BlogProvider from './context/BlogContext';

function App() {
  return (

    <BlogProvider>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/media-training" element={<MediaTraining />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
     </BlogProvider>
  );
}

export default App;
