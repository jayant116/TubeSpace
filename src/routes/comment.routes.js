import { Router } from "express"

import  {getVideoComments,addComment,updateComment,deleteComment} from "../"
import { verifyjwt } from "../middlewares/auth.middleware"


const router= Router()

router.route('/:videoId').post(verifyjwt,addComment)
router.route('/:videoId').get(getVideoComments)
router.route('/:commentId').patch(verifyjwt,updateComment)
router.route('/:commentId').delete(verifyjwt,deleteComment)

