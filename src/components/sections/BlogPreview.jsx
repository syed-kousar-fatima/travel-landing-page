import React from 'react';
import SectionTitle from '../common/SectionTittle';
import BlogCard from '../cards/BlogCard';
import { blogData } from '../../data/blogData';

const BlogPreview = () => {
  return (
    <section className="py-24 px-6 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          subtitle="Blog & News"
          title="Insights for a Greener Planet"
          description="Stay updated with the latest trends in green technology and corporate sustainability."
        />
        <div className="grid md:grid-cols-3 gap-8">
          {blogData.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
