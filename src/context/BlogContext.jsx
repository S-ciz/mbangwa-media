import { createContext, useContext, useEffect, useState } from "react";

const BASE_URL = import.meta.env.VITE_SERVER;
const BlogContext = createContext();

export default function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/posts?populate=*`);

        if (!response.ok) {
          throw new Error("Blogs are unavailable at the moment!");
        }
        const data = await response.json();
        const mapped = data.data.map((item) => {
          return {
            id: item.documentId,
            slug: item.slug,
            title: item.title,
            category: item.category,
            date: item.date,
            readTime: item.readTime,
            featured: item.featured,
            image: item.image.url,
          };
        });

        setBlogs(mapped);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  function getSingleBlog(slug) {
    return blogs.find((b) => b.slug === slug);
  }

  return (
    <BlogContext.Provider value={{ blogs, loading, error, getSingleBlog }}>
      {children}
    </BlogContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBlogs() {
  return useContext(BlogContext);
}
