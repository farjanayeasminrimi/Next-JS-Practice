import Link from "next/link";

const Blog = ({ blog }) => {
  const { content, author } = blog;
  return (
    <div className="p-5 border border-gray-300 mt-3 rounded-lg">
      <p>{content}</p>
      <h2>{author}</h2>
      <Link href={`/blogs/${blog.id}`} className="btn btn-primary mt-4">
        See More
      </Link>
    </div>
  );
};

export default Blog;
