import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { baseUrl } from "../baseUrl";
import axios from "axios";
import Loader from "../Components/Loader";
import { compareAsc, format } from "date-fns";
import { ArrowLeft, Trash2Icon } from "lucide-react";
import { useContext } from "react";
import { AdminContext } from "../Context/AdminContext";
import AdvertDisplay from "../Components/AdvertDisplay";
import { ToastContainer, toast } from 'react-toastify';

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const { admin } = useContext(AdminContext);
  const [formData, setFormData] = useState({
    user: "Anonymous", // default name
    text: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // getting comments
  const fetchComments = async () => {
    try {
      const response = await axios.get(`${baseUrl}comments/${id}`);
      setComments(response.data);
    } catch (err) {
      setError(err.response.data.message);
      console.log(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [id]);

  // post comments
  const postComment = async (e) => {
    e.preventDefault();
    try {
      setCommentLoading(true);
      let blogId = id;
      const response = await axios.post(`${baseUrl}comments`, {
        blogId,
        user: formData.user,
        text: formData.text,
      });
      setFormData({ user: "", text: "" });
      fetchComments();
      console.log(response);
      toast.success(response.data.message, {
        autoClose: 3000,
        position: "top-right",
      });
    } catch (err) {
      console.log(err);
      toast.error(err.response.data.message, {
        autoClose: 3000,
        position: "top-right",
      });
    } finally {
      setCommentLoading(false);
    }
  };

  //deleting comments
  const handleDelete = async (commentId) => {
    try {
      const response = await axios.delete(`${baseUrl}comments`, {data: { commentId}});
      fetchComments()
      console.log(response);
      toast.success(response.data.message, {
        autoClose: 3000,
        position: "top-right",
      });
    } catch (err) {
      console.log(err);
      toast.error(err.response.data.message, {
        autoClose: 3000,
        position: "top-right",
      });
    }
  };

  // getting blog posts
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(`${baseUrl}blog/${id}`);
        const blogData = response.data;
        setBlog(blogData);
      } catch (err) {
        setError("Failed to fetch blog details.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) return <Loader />;
  if (error) {
    return <div className="text-white text-center p-6">{error}</div>;
  }

  if (!blog) return null;

  return (
    <div className="lg:py-9 py-9 px-2 text-white bg-black min-h-screen fade-in">
      <div className="px-4 md:px-10 w-full md:w-2/3 lg:w-1/2 mx-auto space-y-4">
      <AdvertDisplay />
        <img
          src={blog.img}
          alt={blog.title}
          className="w-full rounded-xl object-cover max-h-[400px] md:max-h-[500px]"
        />

        <h1 className="text-2xl md:text-3xl font-bold text-white">
          {blog.title}
        </h1>

        <div className="text-sm text-gray-400">
          <span>By {blog.author}</span> |{" "}
          <span>
            {blog.date} {format(new Date(blog.createdAt), "do MMMM, yyyy")}
          </span>
        </div>

        <p className="text-gray-300 whitespace-pre-line leading-relaxed ">
          {blog.content}
        </p>

        {/* comments  */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Leave a Comment</h2>
          <form className="space-y-4" onSubmit={postComment}>
            <input
              name="user"
              onChange={handleChange}
              type="text"
              placeholder="Your name (optional)"
              className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-customBlue"
            />
            <textarea
              name="text"
              onChange={handleChange}
              placeholder="Write your comment..."
              rows="4"
              required
              className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-customBlue"
            ></textarea>
            <button
              disabled={commentLoading}
              type="submit"
              className="px-6 py-2 bg-customBlue text-white rounded-md font-medium hover:bg-blue-700 transition disabled:bg-customBlue/20 flex items-center justify-center"
            >
              {commentLoading ? <Loader /> : "Post Comment"}
            </button>
          </form>
        </div>

        {/* Comments Section */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold mb-4">Comments</h2>
          <div className="space-y-4">
            {/* Example comment */}
            {comments.map((comment) => (
              <div
                key={comment._id}
                className="bg-gray-900 border border-gray-700 rounded-lg p-4"
              >
                {admin && (
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="text-red-500 text-sm hover:underline mb-2 hover:text-red-500/20"
                  >
                    <Trash2Icon />
                  </button>
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-white">
                    {comment.user}
                  </span>
                  <span className="text-sm text-gray-400">
                    {format(new Date(comment.createdAt), "do MMMM, yyyy")}
                  </span>
                </div>
                <p className="text-gray-300">{comment.text}</p>
              </div>
            ))}
          </div>
        </div>

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2 text-customBlue border border-customBlue rounded-md font-semibold transition duration-200 hover:bg-customBlue hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </div>
    </div>
  );
};

export default BlogDetails;
