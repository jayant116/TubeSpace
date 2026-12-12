
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { Watchhistory } from "../models/watchhistroy.model.js"


const  addVideoToWatchHistory= asyncHandler(async(req,res)=>{

     const {videoId}=req.params
     const userid=req.user._id


     const response = await Watchhistory.findOne({video:videoId,user:userid})

     if(response)
     {
        response.updatedAt = new Date();
        await response.save();

        return res.status(200).json(
        new ApiResponse(200, response, "Watchhistory Updated Successfully"))
     }

     const AddWatchhistory = await Watchhistory.create({video:videoId,user:userid})


     return res.status(200).
     json(new ApiResponse(200,AddWatchhistory,"Watchhistory Added Succesfully"))

})


const getWatchHistory=asyncHandler(async(req,res)=>{

     const userid=req.user._id
     
     const response = await Watchhistory.find({user:userid}).populate("user").populate({path:"video",populate:{path:"owner",select:"username avatar"}})

    
     return res.status(200).
     json(new ApiResponse(200,response,"Watchhistory fetched Succesfully"))


})


const removeVideoFromWatchHistory=asyncHandler(async(req,res)=>{
    
    const {videoId}=req.params
    const userid=req.user._id

     const response = await Watchhistory.deleteOne({video:videoId,user:userid})

     if (response.deletedCount === 0) {
    throw new ApiError(404, "Video not found in watch history");
     }

      return res.status(200).
     json(new ApiResponse(200,response,"Watchhistory video deleted Succesfully"))
})


const clearWatchHistory =asyncHandler(async(req,res)=>{

     
    const userid=req.user._id

     const response = await Watchhistory.deleteMany({user:userid})

     if (response.deletedCount === 0) {
    throw new ApiError(404, "No watched history founded");
     }

      return res.status(200).
     json(new ApiResponse(200,response,"Watchhistory clear Succesfully"))

    
})


export {addVideoToWatchHistory,getWatchHistory,removeVideoFromWatchHistory,clearWatchHistory}