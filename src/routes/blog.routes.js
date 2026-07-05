import express from 'express';
import { blogController } from '../controllers/blog.controller.js';
import { validateBlog } from '../middleware/validateBlog.js';

const router = express.Router();

// Get all blogs & create blog
router.route('/')
  .get(blogController.getAllBlogs)
  .post(validateBlog, blogController.createBlog);

// Get single blog by slug
router.route('/:slug')
  .get(blogController.getBlogBySlug);

// Update and Delete blog by ID
router.route('/:id')
  .put(validateBlog, blogController.updateBlog)
  .delete(blogController.deleteBlog);

export default router;
  