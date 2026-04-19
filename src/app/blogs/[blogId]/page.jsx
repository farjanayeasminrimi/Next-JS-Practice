const BlogDetails = async ({ params }) => {
  const blogsArr = [
    {
      id: 1,
      title: "Mastering JavaScript ES6 Features",
      author: "Wasif Hasan",
      date: "2026-03-10",
      category: "Programming",
      content:
        "Learn how ES6 features like arrow functions, destructuring, and modules can improve your JavaScript code efficiency and readability.",
      tags: ["JavaScript", "ES6", "Web Development"],
    },
    {
      id: 2,
      title: "A Beginner’s Guide to React",
      author: "Arif Almas",
      date: "2026-03-18",
      category: "Frontend Development",
      content:
        "This guide introduces the core concepts of React including components, props, state, and hooks for building modern web applications.",
      tags: ["React", "JavaScript", "Frontend"],
    },
    {
      id: 3,
      title: "Top 10 Tips for IELTS Speaking Success",
      author: "Nishad Mahmud",
      date: "2026-04-01",
      category: "Education",
      content:
        "Improve your IELTS speaking band score with practical tips, common mistakes to avoid, and strategies to speak confidently.",
      tags: ["IELTS", "Speaking", "English Learning"],
    },
    {
      id: 4,
      title: "How to Stay Productive and Beat Laziness",
      author: "Istiak Ahmed",
      date: "2026-04-12",
      category: "Self Development",
      content:
        "Discover simple habits and mindset shifts that can help you overcome laziness and stay productive throughout the day.",
      tags: ["Productivity", "Motivation", "Self Growth"],
    },
  ];
  const { blogId } = await params;
  const blogData = blogsArr.find((blog) => blog.id === parseInt(blogId));
  console.log(blogData);
  return (
    <div>
      <h1 className="text-2xl">Blog Details Here</h1>
      <div>
        <h2>Id: {blogData.id}</h2>
        <h3>Name:{blogData.author}</h3>
        <p>Content:{blogData.content}</p>
      </div>
    </div>
  );
};

export default BlogDetails;
