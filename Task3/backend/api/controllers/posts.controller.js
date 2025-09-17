import Post from '../models/Post.js';
import createError from 'http-errors';

const postController = {
  // @desc    Get all posts
  // @route   GET /api/v1/posts
  // @access  Public
  getAllPosts: async (req, res, next) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;

      // Build query
      let query = {};
      
      // Search in title and content
      if (req.query.search) {
        query.$or = [
          { title: { $regex: req.query.search, $options: 'i' } },
          { body: { $regex: req.query.search, $options: 'i' } }
        ];
      }

      // Get posts with pagination
      const posts = await Post.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Post.countDocuments(query);

      res.status(200).json({
        success: true,
        count: posts.length,
        total,
        pagination: {
          page,
          limit,
          pages: Math.ceil(total / limit)
        },
        data: posts
      });
    } catch (error) {
      next(createError(500, error.message));
    }
  },

  // @desc    Get single post
  // @route   GET /api/v1/posts/:id
  // @access  Public
  getPostById: async (req, res, next) => {
    try {
      const post = await Post.findById(req.params.id);

      if (!post) {
        return next(createError(404, 'Post not found'));
      }

      res.status(200).json({
        success: true,
        data: post
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return next(createError(400, 'Invalid post ID format'));
      }
      next(createError(500, error.message));
    }
  },

  // @desc    Create new post
  // @route   POST /api/v1/posts
  // @access  Public
  createPost: async (req, res, next) => {
    try {
      const post = await Post.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Post created successfully',
        data: post
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(err => err.message);
        return next(createError(400, messages.join(', ')));
      }
      next(createError(500, error.message));
    }
  },

  // @desc    Update post
  // @route   PUT /api/v1/posts/:id
  // @access  Public
  updatePost: async (req, res, next) => {
    try {
      const post = await Post.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true
        }
      );

      if (!post) {
        return next(createError(404, 'Post not found'));
      }

      res.status(200).json({
        success: true,
        message: 'Post updated successfully',
        data: post
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return next(createError(400, 'Invalid post ID format'));
      }
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(err => err.message);
        return next(createError(400, messages.join(', ')));
      }
      next(createError(500, error.message));
    }
  },

  // @desc    Delete post
  // @route   DELETE /api/v1/posts/:id
  // @access  Public
  deletePost: async (req, res, next) => {
    try {
      const post = await Post.findByIdAndDelete(req.params.id);

      if (!post) {
        return next(createError(404, 'Post not found'));
      }

      res.status(200).json({
        success: true,
        message: 'Post deleted successfully',
        data: {}
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return next(createError(400, 'Invalid post ID format'));
      }
      next(createError(500, error.message));
    }
  }
};

export { postController };