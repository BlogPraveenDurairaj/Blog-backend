# Blog Management Backend

A production-ready Node.js & Express.js backend for a Blog Management System using Prisma ORM, Neon PostgreSQL, and modern ES Modules (import/export).

## Features

- **Blog CRUD operations**:
  - Create, retrieve, update, and delete blog posts.
  - Slug-based retrievals for search engine optimization (SEO).
  - Automatically handles `createdAt` and `updatedAt` timestamps.
- **Published Date tracking**: Transitioning a blog to `Published` automatically sets the `publishedAt` date.
- **View Count Tracker**: Automatically increments a blog's views each time it is retrieved by its slug (only if published).
- **Validation**: Strict validation of required fields for both creation and updates, returning standard HTTP codes.
- **Error Handling**: Global middleware translates validation failures, Prisma errors (like duplicate slugs), and system crashes into standardized JSON error responses.
- **Database Driver Adapter**: Ready for Neon PostgreSQL and Prisma 7 using connection pooling.

---

## Tech Stack

- **Runtime**: Node.js (>= 20.x)
- **Framework**: Express.js (v5)
- **ORM**: Prisma (v7)
- **Database**: PostgreSQL (Neon.tech or any Postgres instance)
- **Module System**: ES Modules (`type: "module"`)

---

## Folder Structure

```
backend/
├── prisma/
│   └── schema.prisma        # Prisma Database Schema
├── src/
│   ├── config/
│   │   └── prisma.js        # Reusable Prisma client singleton
│   ├── controllers/
│   │   └── blog.controller.js # Request controllers (thin layer)
│   ├── middleware/
│   │   ├── errorHandler.js  # Global error interceptor
│   │   └── validateBlog.js  # Request validation middleware
│   ├── routes/
│   │   └── blog.routes.js   # Route definitions mapped to controller
│   ├── services/
│   │   └── blog.service.js  # Core business logic layer
│   ├── utils/
│   │   ├── appError.js      # Custom operational error wrapper
│   │   └── asyncHandler.js  # Async request wrapper to prevent try-catch boilerplates
│   ├── app.js               # Express application setup
│   └── server.js            # Server entrypoint
├── .env                     # Environment variables
├── .env.example             # Environment variables template
├── package.json             # NPM dependencies & scripts
└── README.md                # Project Documentation
```

---

## Getting Started

### 1. Prerequisites
- **Node.js**: Ensure you have Node.js installed (`node -v` >= 20.x recommended).
- **Database**: Sign up on [Neon.tech](https://neon.tech/) and create a free PostgreSQL database.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory (based on `.env.example`):
```env
PORT=5000
DATABASE_URL="postgresql://<username>:<password>@<neon-hostname>/<dbname>?sslmode=require"
```

### 4. Database Migrations
Prisma 7 uses the `prisma.config.ts` to manage migrations. Create and apply the database migrations using the command below:
```bash
npm run prisma:migrate -- name="init_blogs"
```
This will apply the `schema.prisma` models to your database and generate the Prisma Client.

### 5. Running the Application

- **Development Mode** (with hot-reload using Node --watch):
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm run start
  ```

---

## API Documentation

### Base URL
`http://localhost:5000`

---

### Endpoints

#### 1. Health Check
Checks if the server is running properly.
- **URL**: `/health`
- **Method**: `GET`
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "message": "Blog management backend API is running smoothly",
    "timestamp": "2026-06-28T07:12:00.000Z"
  }
  ```

#### 2. Create Blog
Creates a new blog post.
- **URL**: `/api/blogs`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "title": "Getting Started with TipTap",
    "metaTitle": "TipTap Editor Tutorial",
    "metaDescription": "Learn how to use TipTap editor in your application.",
    "ogImage": "https://example.com/tiptap-og.jpg",
    "slug": "getting-started-with-tiptap",
    "excerpt": "A brief overview of setting up TipTap editor.",
    "content": "<p>This is the tiptap editor HTML content...</p>",
    "coverImage": "https://example.com/tiptap-cover.jpg",
    "status": "Draft"
  }
  ```
- **Success Response**: `201 Created`
  ```json
  {
    "success": true,
    "message": "Blog created successfully",
    "data": {
      "id": "cjb1234567890abcdef",
      "title": "Getting Started with TipTap",
      "slug": "getting-started-with-tiptap",
      "excerpt": "A brief overview of setting up TipTap editor.",
      "content": "<p>This is the tiptap editor HTML content...</p>",
      "coverImage": "https://example.com/tiptap-cover.jpg",
      "status": "Draft",
      "views": 0,
      "createdAt": "2026-06-28T07:15:00.000Z",
      "updatedAt": "2026-06-28T07:15:00.000Z",
      "publishedAt": null
    }
  }
  ```
- **Error Response (Duplicate Slug)**: `400 Bad Request`
  ```json
  {
    "success": false,
    "message": "Blog slug must be unique. A blog with this slug already exists."
  }
  ```

#### 3. Get All Blogs
Retrieves all blog posts ordered by newest first.
- **URL**: `/api/blogs`
- **Method**: `GET`
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "message": "Blogs retrieved successfully",
    "data": [
      {
        "id": "cjb1234567890abcdef",
        "title": "Getting Started with TipTap",
        "slug": "getting-started-with-tiptap",
        ...
      }
    ]
  }
  ```

#### 4. Get Blog By Slug
Retrieves a single blog using its slug. **Note**: If the blog status is `Published`, the view count is automatically incremented by 1.
- **URL**: `/api/blogs/:slug`
- **Method**: `GET`
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "message": "Blog retrieved successfully",
    "data": {
      "id": "cjb1234567890abcdef",
      "title": "Getting Started with TipTap",
      "slug": "getting-started-with-tiptap",
      "views": 1,
      ...
    }
  }
  ```
- **Error Response (Not Found)**: `404 Not Found`
  ```json
  {
    "success": false,
    "message": "Blog not found"
  }
  ```

#### 5. Update Blog
Updates all fields of an existing blog by its ID.
- **URL**: `/api/blogs/:id`
- **Method**: `PUT`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "title": "Getting Started with TipTap (Updated)",
    "metaTitle": "TipTap Editor Tutorial Updated",
    "metaDescription": "Learn how to use TipTap editor in your application (Updated).",
    "ogImage": "https://example.com/tiptap-og.jpg",
    "slug": "getting-started-with-tiptap-updated",
    "excerpt": "An updated brief overview of setting up TipTap editor.",
    "content": "<p>This is the updated content...</p>",
    "coverImage": "https://example.com/tiptap-cover.jpg",
    "status": "Published"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "message": "Blog updated successfully",
    "data": {
      "id": "cjb1234567890abcdef",
      ...
      "status": "Published",
      "publishedAt": "2026-06-28T07:20:00.000Z"
    }
  }
  ```

#### 6. Delete Blog
Deletes a blog by its ID.
- **URL**: `/api/blogs/:id`
- **Method**: `DELETE`
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "message": "Blog deleted successfully",
    "data": null
  }
  ```
"# Blog-backend" 
