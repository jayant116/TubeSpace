import { Router } from "express"

import  {getVideoComments,addComment,updateComment,deleteComment} from "../controllers/comment.controller.js"
import { verifyjwt } from "../middlewares/auth.middleware.js"


const router= Router()

router.route('/:videoId').post(verifyjwt,addComment)
router.route('/c/:videoId').get(getVideoComments)
router.route('/:commentId').patch(verifyjwt,updateComment)
router.route('/c/:commentId').delete(verifyjwt,deleteComment)

export default router;