
import { Router  } from "express";

import { verifyjwt  } from "../middlewares/auth.middleware";
import {toggleVideoLike,toggleCommentLike,toggleTweetLike,getLikedVideos} from "../controllers/like.controller"


const router =Router();


router.route('/videos/:videoId').patch(verifyjwt,toggleVideoLike)
router.route('/comments/:commentId').patch(verifyjwt,toggleCommentLike)
router.route('/tweets/:tweetId').patch(verifyjwt,toggleTweetLike)
router.route('/getLikedVideos').get(verifyjwt,getLikedVideos)

