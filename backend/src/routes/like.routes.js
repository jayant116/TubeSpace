
import { Router  } from "express";

import { verifyjwt  } from "../middlewares/auth.middleware.js";
import {toggleVideoLike,toggleCommentLike,toggleTweetLike,getLikedVideos} from "../controllers/like.controller.js"


const router =Router();


router.route('/videos/:videoId').post(verifyjwt,toggleVideoLike)
router.route('/comments/:commentId').patch(verifyjwt,toggleCommentLike)
router.route('/tweets/:tweetId').post(verifyjwt,toggleTweetLike)
router.route('/getLikedVideos').get(verifyjwt,getLikedVideos)



export default router