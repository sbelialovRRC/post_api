import { Request, Response, NextFunction } from "express";
import * as postService from "../services/postService";
import { successResponse, errorResponse } from "../models/responseModel";
import { postSchema } from "../validations/postValidation";
import { Post } from "../models/postModel";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { auth } from "../../../config/firebaseConfig";


export const setCustomClaims = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const { uid, claims } = req.body;

    try {
        await auth.setCustomUserClaims(uid, claims);
        res.status(HTTP_STATUS.OK).json({
            message: `Custom claims set for user: ${uid}`,
            success: true,
        });
    } catch (error: unknown) {
        next(error);
    }
};