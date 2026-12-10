import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Like } from "../models/like.model.js";
import {Video} from "../models/video.model.js"
import {Comment} from "../models/comment.model.js"
import {Tweet} from "../models/tweet.model.js"


const toggleVideoLike = asyncHandler(async (req, res) => {
    
      const {videoId} = req.params
      const userId =req.user._id;

      const LikeDoc=await Like.findOne({video:videoId,likedBy:userId})

      const video =await Video.findById(videoId)
      
      if(!video) throw new ApiError(404,"video not found")

      if(!LikeDoc)
      {
       const createLike=  await Like.create({
            video:videoId,
            likedBy:userId
         })

        if(!createLike) throw new ApiError(500, "Failed to like video");

        return res.status(200).
        json(
           new ApiResponse(200, createLike, "Video liked successfully")
        )

      }
      else{
       const removeLike = await Like.findByIdAndDelete(LikeDoc._id)

       if(!removeLike)
       {
           throw new ApiError(404, "Like not found");
       }

       return res.status(200).
        json(
            new ApiResponse(200,removeLike,"unlike successfull")
        )
      }

   
})


const toggleCommentLike = asyncHandler(async (req, res) => {
    const {commentId} = req.params
    const userId =req.user._id;

    const LikeDoc=await Like.findOne({comment:commentId,likedBy:userId})

     const comment =await Comment.findById(commentId)

    if(!comment) throw new ApiError(404,"comment not found")
    
        if(!LikeDoc)
      {
       const createComment=  await Like.create({
            comment:commentId,
            likedBy:userId
         })

         if(!createComment) throw new ApiError(500, "Failed to like comment");
        
          return res.status(200).
        json(
           new ApiResponse(200, createComment, "Comment liked successfully")
        )

        }
       else{
         
        const removeLike = await Like.findByIdAndDelete(LikeDoc._id)
         
        if(!removeLike)
       {
           throw new ApiError(404, "Like not found");
       }

       return res.status(200).
        json(
            new ApiResponse(200,removeLike,"unlike successfull")
        )
       }
    
})



const toggleTweetLike =asyncHandler(async(req,res)=>{
       
    const {tweetId}=req.params
    const userId =req.user._id;

    const LikeDoc=await Like.findOne({tweet:tweetId,likedBy:userId})

    const tweet =await Tweet.findById(tweetId)

    if(!tweet) throw new ApiError(404,"tweet not found")
    
        if(!LikeDoc)
      {
       const createTweet=  await Like.create({
            tweet:tweetId,
            likedBy:userId
         })

         if(!createTweet) throw new ApiError(500, "Failed to like tweet");
        
          return res.status(200).
        json(
           new ApiResponse(200, createTweet, "tweet liked successfully")
        )

        }
        else{

        const removeTweet = await Like.findByIdAndDelete(LikeDoc._id)
         
        if(!removeTweet)
       {
           throw new ApiError(404, "Tweet not found");
       }

       return res.status(200).
        json(
            new ApiResponse(200,removeTweet,"unlike successfull")
        )
       }


})

const getLikedVideos = asyncHandler(async (req, res) => {

     const userId = req.user._id;
    
     const likedVideos = await Like.find({
        likedBy: userId,
        video: { $ne: null }
        }).select("video").populate("video");

      
        return res.status(200).json(
            new ApiResponse(200,likedVideos,"fetched LikedVideos successfully")
        )


})





export {toggleVideoLike,toggleCommentLike,toggleTweetLike,getLikedVideos}
