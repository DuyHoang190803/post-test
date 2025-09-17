import express from 'express';
import { postController } from '../controllers/posts.controller.js';
import { validate } from '../middlewares/validation.js';
import { postValidation } from '../validation/postValidation.js';

const router = express.Router();

// GET routes
router.get("/", postController.getAllPosts);
router.get("/:id", validate(postValidation.getById), postController.getPostById);

// POST routes
router.post("/", validate(postValidation.create), postController.createPost);

// PUT routes
router.put("/:id", validate(postValidation.update), postController.updatePost);

// DELETE routes
router.delete("/:id", validate(postValidation.delete), postController.deletePost);

export default router;