import expres from "express"
import { addBlog } from "../controllers/admin.controller.js";
import { upload } from "../middleware/multer.middleware.js";
import { verifyAdmin } from "../middleware/admin.middleware.js";

const AdminRouter = expres.Router();

AdminRouter.get("/add-blog",verifyAdmin,upload.single("blogimage"),addBlog)


export default AdminRouter;