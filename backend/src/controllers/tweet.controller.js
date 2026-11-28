import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {Tweet} from "../models/tweet.model.js"
import { ApiResponse } from "../utils/ApiResponse.js";



const createTweet = asyncHandler(async (req, res) => {
    
    const {content}=req.body
    const ownerId=req.user._id   

    if(!content) throw new ApiError(400, "Tweet content is required")
    

    const  createtweet  =await Tweet.create(
        {
         content,
         owner:ownerId
        }
    )

    if(!createtweet)
    {
        throw new ApiError(400, "Tweet content is required")
    }

    return res.status(201).
    json(
        new ApiResponse(201,createtweet,"tweet created successfully")
    )
})

const getUserTweets = asyncHandler(async (req, res) => {
    // TODO: get user tweets
    
         const userId=req.params.userId

          if(!userId) throw new ApiError(400, "User ID is required");

      const usertweet=  await Tweet.find({ owner:userId});

      return res.status(200).
    json(
        new ApiResponse(200,usertweet,"getUserTweets successfully")
    )


})
 

const updateTweet = asyncHandler(async (req, res) => {
    //TODO: update tweet

     const tweetId=req.params.tweetId
     const userId=req.user._id

     const tweet=await Tweet.findById(tweetId);

    if (!tweet) {
    throw new ApiError(404, "Tweet not found");
         }

     if(tweet.owner.toString()!==userId.toString())
     {
        throw new ApiError(403, "Unauthorized request");
     }
     
     const { content } =req.body

     if (!content?.trim()) {
      throw new ApiError(400, "Tweet content is required");
       }

     const updateTweet=await Tweet.findByIdAndUpdate(tweetId,
        {
            $set:{
                content:content
            }
        },
        {
            new :true,
            runValidators: true

        }
     );
     

      return res.status(200).
    json(
        new ApiResponse(200,updateTweet,"updateTweet successfully")
    )

})
    

const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet

     const tweetId=req.params.tweetId
     const userId=req.user._id
      
     const tweet=await Tweet.findById(tweetId);

     if (!tweet) {
    throw new ApiError(404, "Tweet not found");
         }

     if(tweet.owner.toString()!==userId.toString())
     {
        throw new ApiError(403, "Unauthorized request");
     }

    const deletetweet= await Tweet.findByIdAndDelete(tweetId);
    


       return res.status(200).
    json(
        new ApiResponse(200,deletetweet,"deleteTweet successfully")
    )


})




export {createTweet,getUserTweets,updateTweet,deleteTweet }