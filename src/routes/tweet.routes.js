import { Router } from "express";
import { verifyjwt } from "../middlewares/auth.middleware.js";
import {createTweet,getUserTweets,updateTweet,deleteTweet } from "../controllers/tweet.controller.js"

const router =Router()


router.route('/createTweet').post(verifyjwt,createTweet)

router.route('/getUserTweets/:userId').get(getUserTweets)
router.route('/updateTweet/:tweetId').patch(verifyjwt,updateTweet)
router.route('/deleteTweet/:tweetId').delete(verifyjwt,deleteTweet)


export default router; 