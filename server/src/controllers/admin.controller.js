import Blog from "../models/blog.model.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js"
import { uploadToImageKit } from "../utils/imageKit.js";



async function uploadPhoto(file) {
    if (!file.mimetype.startsWith("image/")) throw new ApiError(400, "Choose an image for your profile photo.");
    const upload = await uploadToImageKit(file.buffer, file.originalname);
    if (!upload?.url) throw new ApiError(502, "Could not upload the profile photo.");
    return upload.url;
}


const addBlog = asyncHandler(async (req, res) => {
    const { blogTitel, blogContent } = req.body;
    if (!blogTitel || !blogContent) {
        throw new ApiError(400, "Provied all detiles");
    }
    if (!req.file) {
        throw new ApiError(400, "Upload image for the blog");
    }
    
    const blogImageLink = uploadPhoto(req.file)
    
    const newBlog = new Blog({
        blogTitel,
        blogContent,
        blogImageLink
    })
    await newBlog.save();
    return res.json(new ApiResponse(201,null,"new Blog created Successfully."))
})

export { addBlog }