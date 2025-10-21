import Joi, { ObjectSchema } from "joi";
import { PostRequestModel } from "../models/postRequestModel";
import { UpdatePostRequestModel } from "../models/updatePostRequestModel";

// Item operation schemas organized by request part
export const postSchema = {
    // POST /items - Create new item
    create: {
        body: Joi.object<PostRequestModel>({
            content: Joi.string().required().messages({
                "any.required": "Content is required",
                "string.empty": "Content cannot be empty",
            }),
            userId: Joi.string().required().messages({
                "any.required": "User ID is required",
                "string.empty": "User ID cannot be empty",
            }),
        }),
    },
    // PUT/PATCH /items/:id - Update item
    update: {
        body: Joi.object<UpdatePostRequestModel>({
            content: Joi.string().required().messages({
                "any.required": "Content is required",
                "string.empty": "Content cannot be empty",
            }),
        }),
    },
};