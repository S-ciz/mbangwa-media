import {AboutPreview} from "../components/sections/AboutPreview"
import { useParams } from "react-router-dom";
import { useBlogs } from "../context/BlogContext";

const BlogPost = () => {
  
    const {slug} = useParams()
    const {getSingleBlog} = useBlogs();

    const blog = getSingleBlog(slug)

    return ( <div> 

        <AboutPreview image={blog.image} categories={[ blog.category ]} title={blog.title} text={blog.excerpt}/>

    </div> );
}
 
export default BlogPost;