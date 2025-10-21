
/**
* @openapi
* components:
*   validations:
*     PostSchema:
*       type: object
*       properties:
*         userId:
*           type: string
*           example: "user_12345"
*         content:
*           type: string
*           example: "This is a sample post content."
*       required:
*         - userId
*         - content
*/
export interface PostRequestModel {
    userId: string;
    content: string;
}