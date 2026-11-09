import mongoose from "mongoose"
import {Video}  from "../models/video.model"
import { Like } from "../models/like.model"
import { Subscription } from "../models/user.model"
import { ApiResponse } from "../utils/ApiResponse"
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from "../utils/ApiError.js"
import {ApiResponse } from '../utils/ApiResponse.js';







const getChannelStats = asyncHandler(async (req, res) => {
    // TODO: Get the channel stats like total video views, total subscribers, total videos, total likes etc.
    
       const userId=req.user._id


       const totalLike= await Video.aggregate([
        {
         
            $match:{
              owner:new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $lookup:{
                from:"likes",
                localField:"_id",
                foreignField:"video",
                as:"likedBy"
            }
           
        },
        {
            $unwind:"likedBy"
        },
        {
           $count: "totalLikes"
        }
       ])

       const totalviews= await Video.aggregate([
        {
           $match:{
              owner:new mongoose.Types.ObjectId(userId)
            }
        },
        {
             $group:{
                _id:null,
              totalviews:{  
                $sum:"$views"
             }
            }
        }
       ])
         

       const totalVideo= await Video.countDocuments({owner:userId})


       const totalSubscriber= await Video.aggregate([
        {
           $match:{
              _id:new mongoose.Types.ObjectId(userId)
           }

        },
        {
            $lookup:{
                from:"subscriptions",
                localField:"_id",
                foreignField:"channel",
                as:"subscribers"
            }
        },
        {
             $unwind:"subscribers"
        },
        {
            

                $count:"totalSubscriber"
            
        }



    ])

    totalLikes = totalLike[0]?.totalLikes || 0;
    totalSubscriber = totalSubscriber[0]?.totalSubscriber || 0;

  return res.status(200).json(
    new ApiResponse(200,{getChannelStats,totalviews,totalVideo,totalSubscriber},"dashboard fetched successfully")
  )

 
})





const getChannelVideos = asyncHandler(async (req, res) => {
    // Get all the videos uploaded by the channel

    const {channelId} =req.params;

    const channelvideo= await Video.find({owner:channelId})
    

    return res.status(200).json(
    new ApiResponse(200,channelvideo,"dashboard fetched successfully")
  )

})

export {
    getChannelStats, 
    getChannelVideos
    }