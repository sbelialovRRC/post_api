import { Request, Response, NextFunction } from "express";
import * as postService from "../services/postService";
import { successResponse, errorResponse } from "../models/responseModel";
import { postSchema } from "../validations/postValidation";
import { Post } from "../models/postModel";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { auth } from "../../../config/firebaseConfig";

/**
 * Handles updating a post.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {NextFunction} next - The next middleware function.
 * @returns {Promise<void>}
 */
export const createPost = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { error, value } = postSchema.create.body.validate(req.body, { abortEarly: false });

        if (error) {
          res.status(HTTP_STATUS.BAD_REQUEST).json(errorResponse(
            "Validation failed",
            error.details.map(d => d.message).join(", ")
          ));
          return;
        }

        let newPost: Post = {
          content: value.content,
          userId: value.userId,
          createdAt: new Date(),
          updatedAt: new Date(),
        }

        await postService.createPost(newPost);
        res.status(HTTP_STATUS.OK).json(successResponse({}, "Post created successfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Handles retrieving all posts.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {NextFunction} next - The next middleware function.
 * @returns {Promise<void>}
 */
export const getPosts = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const posts = await postService.getPosts();
        res.status(HTTP_STATUS.OK).json(successResponse(posts, "Posts retrieved successfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Handles retrieving a post by ID.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {NextFunction} next - The next middleware function.
 * @returns {Promise<void>}
 */
export const getPostById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        const post = await postService.getPostById(id);

        if (!post) {
            res.status(HTTP_STATUS.NOT_FOUND).json(errorResponse("Post not found", HTTP_STATUS.NOT_FOUND.toString()));
            return;
        }

        res.status(HTTP_STATUS.OK).json(successResponse(post, "Post retrieved successfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Handles updating a post by ID.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {NextFunction} next - The next middleware function.
 * @returns {Promise<void>}
 */
export const updatePost = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const { error, value } = postSchema.update.body.validate(req.body, { abortEarly: false });

        if (error) {
          res.status(HTTP_STATUS.BAD_REQUEST).json(errorResponse(
            "Validation failed",
            error.details.map(d => d.message).join(", ")
          ));
          return;
        }

        await postService.updatePost(id, value.content);
        res.status(HTTP_STATUS.OK).json(successResponse({}, "Post updated successfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Handles deleting a post by ID.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {NextFunction} next - The next middleware function.
 * @returns {Promise<void>}
 */
export const deletePost = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        await postService.deletePost(id);
        res.status(HTTP_STATUS.OK).json(successResponse({}, "Post deleted successfully"));
    } catch (error: unknown) {
        next(error);
    }
};
