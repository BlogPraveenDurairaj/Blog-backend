import { blogService } from '../services/blog.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const blogController = {
  /**
   * Create a blog
   * POST /api/blogs
   */
  createBlog: asyncHandler(async (req, res, next) => {
    const newBlog = await blogService.createBlog(req.body);
    return res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      data: newBlog
    });
  }),

  /**
   * Get all blogs
   * GET /api/blogs
   */
  getAllBlogs: asyncHandler(async (req, res, next) => {
    const blogs = await blogService.getAllBlogs();
    return res.status(200).json({
      success: true,
      message: 'Blogs retrieved successfully',
      data: blogs
    });
  }),

  /**
   * Get a blog by slug
   * GET /api/blogs/:slug
   */
  getBlogBySlug: asyncHandler(async (req, res, next) => {
    const { slug } = req.params;
    const blog = await blogService.getBlogBySlug(slug);
    return res.status(200).json({
      success: true,
      message: 'Blog retrieved successfully',
      data: blog
    });
  }),

  /**
   * Update a blog
   * PUT /api/blogs/:id
   */
  updateBlog: asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const updatedBlog = await blogService.updateBlog(id, req.body);
    return res.status(200).json({
      success: true,
      message: 'Blog updated successfully',
      data: updatedBlog
    });
  }),

  /**
   * Delete a blog
   * DELETE /api/blogs/:id
   */
  deleteBlog: asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    await blogService.deleteBlog(id);
    return res.status(200).json({
      success: true,
      message: 'Blog deleted successfully',
      data: null
    });
  })
};
