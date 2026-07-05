import { AppError } from '../utils/appError.js';

// Regex to validate a slug (alphanumeric and hyphens, no consecutive hyphens, no leading/trailing hyphens)
const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Basic URL validation pattern
const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;

export const validateBlog = (req, res, next) => {
  const {
    title,
    metaTitle,
    metaDescription,
    ogImage,
    slug,
    content,
    coverImage,
    status
  } = req.body;

  const errors = [];

  // Validate title
  if (!title || typeof title !== 'string' || title.trim() === '') {
    errors.push('title is required and must be a non-empty string');
  }

  // Validate metaTitle
  if (!metaTitle || typeof metaTitle !== 'string' || metaTitle.trim() === '') {
    errors.push('metaTitle (meta title) is required and must be a non-empty string');
  }

  // Validate metaDescription
  if (!metaDescription || typeof metaDescription !== 'string' || metaDescription.trim() === '') {
    errors.push('metaDescription (meta description) is required and must be a non-empty string');
  }

  // Validate ogImage
  // if (!ogImage || typeof ogImage !== 'string' || ogImage.trim() === '') {
  //   errors.push('ogImage (og image url) is required');
  // }

  // Validate slug
  if (!slug || typeof slug !== 'string' || slug.trim() === '') {
    errors.push('slug is required and must be a non-empty string');
  } else if (!slugRegex.test(slug)) {
    errors.push('slug is invalid. It must contain only lowercase letters, numbers, and hyphens (e.g., my-first-blog)');
  }

  // Validate content
  if (!content || typeof content !== 'string' || content.trim() === '') {
    errors.push('content is required and must be a non-empty string');
  }

  // Validate coverImage
  // if (!coverImage || typeof coverImage !== 'string' || coverImage.trim() === '') {
  //   errors.push('coverImage is required');
  // }

  // Validate status
  if (!status || !['Draft', 'Published'].includes(status)) {
    errors.push("status is required and must be either 'Draft' or 'Published'");
  }

  if (errors.length > 0) {
    return next(new AppError(errors.join('. '), 400));
  }

  next();
};
