import prisma from '../config/prisma.js';
import { AppError } from '../utils/appError.js';

export const blogService = {
  /**
   * Create a new blog post
   */
  async createBlog(blogData) {
    const {
      title,
      metaTitle,
      metaDescription,
      ogImage,
      slug,
      content,
      coverImage,
      status,
      readTime,
      metaKeyword
    } = blogData;

    // Check if slug is unique
    const existingBlog = await prisma.blog.findUnique({
      where: { slug }
    });

    if (existingBlog) {
      throw new AppError('Blog slug must be unique. A blog with this slug already exists.', 400);
    }

    // Set publishedAt if the status is Published
    const publishedAt = status === 'Published' ? new Date() : null;

    const newBlog = await prisma.blog.create({
      data: {
        title,
        metaTitle,
        metaDescription,
        ogImage,
        slug,
        content,
        coverImage,
        status,
        publishedAt,
        readTime,
        metaKeyword
      }
    });

    return newBlog;
  },

  /**
   * Get all blogs ordered by newest first (createdAt desc)
   */
  async getAllBlogs() {
    return await prisma.blog.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
  },

  /**
   * Get a single blog by slug and increment view count if published
   */
  async getBlogBySlug(slug) {
    const blog = await prisma.blog.findUnique({
      where: { slug }
    });

    if (!blog) {
      throw new AppError('Blog not found', 404);
    }

    // Increment views only if the blog is Published
    if (blog.status === 'Published') {
      const updatedBlog = await prisma.blog.update({
        where: { id: blog.id },
        data: {
          views: {
            increment: 1
          }
        }
      });
      return updatedBlog;
    }

    return blog;
  },

  /**
   * Update an existing blog
   */
  async updateBlog(id, blogData) {
    const {
      title,
      metaTitle,
      metaDescription,
      ogImage,
      slug,
      content,
      coverImage,
      status,
      readTime,
      metaKeyword
    } = blogData;

    // Find the existing blog
    const blog = await prisma.blog.findUnique({
      where: { id }
    });

    if (!blog) {
      throw new AppError('Blog not found', 404);
    }

    // If slug is being updated, check if it's unique
    if (slug && slug !== blog.slug) {
      const existingBlog = await prisma.blog.findUnique({
        where: { slug }
      });
      if (existingBlog) {
        throw new AppError('Blog slug must be unique. A blog with this slug already exists.', 400);
      }
    }

    // Handle publishedAt transitions
    let publishedAt = blog.publishedAt;
    if (status === 'Published' && blog.status !== 'Published') {
      publishedAt = new Date();
    } else if (status === 'Draft') {
      publishedAt = null;
    }

    const updatedBlog = await prisma.blog.update({
      where: { id },
      data: {
        title,
        metaTitle,
        metaDescription,
        ogImage,
        slug,
        content,
        coverImage,
        status,
        publishedAt,
        readTime,
        metaKeyword 
      }
    });

    return updatedBlog;
  },

  /**
   * Delete a blog by its ID
   */
  async deleteBlog(id) {
    // Find first to raise 404 if not found
    const blog = await prisma.blog.findUnique({
      where: { id }
    });

    if (!blog) {
      throw new AppError('Blog not found', 404);
    }

    await prisma.blog.delete({
      where: { id }
    });

    return true;
  }
};
