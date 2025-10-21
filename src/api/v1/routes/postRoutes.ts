import express from "express";
import * as postController from "../controllers/postController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router = express.Router();

/**
 * @openapi
 * /posts:
 *   get:
 *     summary: Get all posts
 *     responses:
 *       '200':
 *         description: All posts retrieved successfully
 */
router.get("/", authenticate, postController.getPosts);

/**
 * @openapi
 * /posts/{id}:
 *   get:
 *     summary: Get a post by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the post to retrieve
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Post retrieved successfully
 */
router.get("/:id", authenticate, postController.getPostById);

/**
* @openapi
* /posts:
*   post:
*     summary: Create a new post
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             $ref: '#/components/validations/PostSchema'
*     responses:
*      '200':
*         description: Post created successfully
*/
router.post("/", authenticate,  postController.createPost);

router.put("/:id",authenticate, postController.updatePost);

router.delete("/:id", authenticate,postController.deletePost);

export default router;