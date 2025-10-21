import { Post } from "../models/postModel";
import { PostResponseModel } from "../models/postResponseModel";
import * as firestoreRepository from "../repositories/firestoreRepository";
import { COLLECTIONS } from "../../../constants/collections";
/**
 * Creates a new post.
 * @param {Post} postData - The post data to create.
 * @returns {Promise<void>}
 * @throws {Error} - If validation or repository operation fails.
 */
export const createPost = async (postData: Post): Promise<void> => {
    try {
        await firestoreRepository.createDocument(
            COLLECTIONS.POSTS_COLLECTION,
            postData
        );
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to create post: ${errorMessage}`
        );
    }
};

/**
 * Retrieves all posts.
 * @returns {Promise<PostResponseModel[]>} - Array of all posts.
 * @throws {Error} - If repository operation fails.
 */
export const getPosts = async (): Promise<PostResponseModel[]> => {
    try {
        const snapshot = await firestoreRepository.getDocuments(
            COLLECTIONS.POSTS_COLLECTION
        );

        const posts: PostResponseModel[] = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                userId: data.userId,
                content: data.content,
                createdAt: data.createdAt?.toDate() || new Date(),
                updatedAt: data.updatedAt?.toDate() || new Date(),
            };
        });

        return posts;
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to fetch posts: ${errorMessage}`
        );
    }
};

/**
 * Retrieves a post by ID.
 * @param {string} id - The ID of the post to retrieve.
 * @returns {Promise<PostResponseModel | null>} - The post or null if not found.
 * @throws {Error} - If repository operation fails.
 */
export const getPostById = async (id: string): Promise<PostResponseModel | null> => {
    try {
        const doc = await firestoreRepository.getDocumentById(
            COLLECTIONS.POSTS_COLLECTION,
            id
        );

        if (!doc) {
            return null;
        }

        const data = doc.data();
        return {
            id: doc.id,
            userId: data?.userId,
            content: data?.content,
            createdAt: data?.createdAt?.toDate() || new Date(),
            updatedAt: data?.updatedAt?.toDate() || new Date(),
        };
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to fetch post: ${errorMessage}`
        );
    }
};

/**
 * Updates a post by ID.
 * @param {string} id - The ID of the post to update.
 * @param {string} content - The new content for the post.
 * @returns {Promise<void>}
 * @throws {Error} - If repository operation fails.
 */
export const updatePost = async (id: string, content: string): Promise<void> => {
    try {
        await firestoreRepository.updateDocument(
            COLLECTIONS.POSTS_COLLECTION,
            id,
            {
                content,
                updatedAt: new Date(),
            }
        );
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to update post: ${errorMessage}`
        );
    }
};

/**
 * Deletes a post by ID.
 * @param {string} id - The ID of the post to delete.
 * @returns {Promise<void>}
 * @throws {Error} - If repository operation fails.
 */
export const deletePost = async (id: string): Promise<void> => {
    try {
        await firestoreRepository.deleteDocument(
            COLLECTIONS.POSTS_COLLECTION,
            id
        );
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to delete post: ${errorMessage}`
        );
    }
};