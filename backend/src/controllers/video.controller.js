

import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from "../utils/ApiResponse.js"
import {Video} from "../models/video.model.js"
import {Like} from  "../models/like.model.js"
import { uploudOnCloudinary } from '../utils/cloudnary.js';
import { ApiError } from '../utils/ApiError.js';


const getAllVideos = asyncHandler(async (req, res) => {

    const {page,limit} = req.query
    
    const currentPage=parseInt(page)||1;
    const currentPagelimit=parseInt(limit) || 10;
    
    const skip=(currentPage-1)*currentPagelimit
    const total=await Video.countDocuments({ isPublished: true });
    const totalPage= Math.ceil(total / currentPagelimit)
 

    const AllVideo =await Video.find({ isPublished: true}).skip(skip).limit(currentPagelimit);
    
    
     
    return res.status(200).json(
        new ApiResponse(200,{AllVideo,totalPage},"video fetched ")
    )
     
     
}
)

const publishAVideo = asyncHandler(async (req, res) => {
    const { title, description} = req.body
    
    if(!title) throw new ApiError(400,"title is required")
    if(!description ) throw new ApiError(400,"description is required")

    const  newvideolocalfiles= req.files?.newvideo?.[0]?.path;
    const  thumbnaillocalfiles=req.files?.thumbnail?.[0]?.path;
    
    if(!newvideolocalfiles)
    {
       throw new ApiError(400,"video is required")
        
    }
    if(!thumbnaillocalfiles)
    {
       throw new ApiError(400,"thumbnail is required")
    }
    
    const newvideo=await uploudOnCloudinary(newvideolocalfiles)
    const thumbnail=await uploudOnCloudinary(thumbnaillocalfiles)
    
     if(!newvideo)
     {
        throw new ApiError(400,"video upload failed")
     }
     if(!thumbnail)
     {
        throw new ApiError(400,"thumbnail upload failed")
     }
     const duration=newvideo.duration

     const video=await Video.create(
          {
            videoFile:newvideo?.url,
            thumbnail:thumbnail.url,
            title,
            description,
            duration,
            owner:req.user._id
          }
     )

     if(!video ) 
     {
        throw new ApiError(400,"thumbnail upload failed")
     }


     return res.status(201).json(
         new ApiResponse(201, video, "Video uploaded successfully")
     )


})


const getVideoById = asyncHandler(async (req, res) => {
      
         const  {videoId} =  req.params;

          if(!videoId)
          {
            throw new ApiError(400,"video request not found");
          }

         
       const video = await Video.findById(videoId);

         if(!video)
         {
            throw new ApiError(400,"video not founded ")
         }

         return res.status(201).
         json(
            new ApiResponse(201,video,"video fetched successfully")
         )


 })


const updateVideo = asyncHandler(async (req, res) => {

      const {videoId} = req.params
      const {title,description} =req.body
      const thumbnail = req.files?.thumbnail?.[0]?.path;        

      if(!videoId )
      {
         throw new ApiError(400,"Video ID is required");
      }

       const reqvideo= await Video.findById(videoId);
        if(!reqvideo) throw new ApiError(404,"Video not found");
        
        if(reqvideo.owner.toString()!==req.user._id.toString())
        {
         throw new ApiError(400,"unautherized request");
         
        }

      
      const updateFields = {};
      
      if(title) updateFields.title=title
      if(description)   updateFields.description=description
      if(thumbnail) updateFields.thumbnail=thumbnail
      
      if(Object.keys(updateFields).length===0)
         {
            throw new ApiError(403,"No fields to update");
            
         } 

      const video= await Video.findByIdAndUpdate(
         videoId,
         {
            $set:updateFields

         },
         {
            new:true,
             runValidators: true
         }

      )
   

      if(!video)
      {
         throw new ApiError(404,"Video not found");
      }
   return res.status(201).
   json(
      new ApiResponse(200,video,"video updated successfully")
   )

 })


const deleteVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    
    if(!videoId)
    {
      throw new ApiError(404,"video not found")
    }

    const reqvideo= await Video.findById(videoId);
        if(!reqvideo) throw new ApiError(404,"Video not found");
        

    if(reqvideo.owner.toString()!==req.user._id.toString())
        {
         throw new ApiError(400,"unautherized request");
         
        }

   const deleteVideo= await Video.findByIdAndDelete(videoId)

   if(!deleteVideo)
   {
      throw new ApiError(404,"Video not found")
      
   }

   return res.status(200).
   json(
       new ApiResponse(200,deleteVideo,"video deleted succesfully")
   )
})

const togglePublishStatus = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    
    const reqvideo= await Video.findById(videoId);
    if(!reqvideo) throw new ApiError(404,"Video not found");
         
   if(reqvideo.owner.toString()!==req.user._id.toString())
     {
       throw new ApiError(403,"unautherized request");
         
     }
    
    reqvideo.isPublished=!reqvideo.isPublished;

      await reqvideo.save();
    
   return res.status(200).
   json(
       new ApiResponse(200,{},"togglePublishStatus successfuly")
   )
})


const incrementVideoView= asyncHandler(async (req, res) => {

     const { videoId } = req.params
     const 

     const video=await Video.findById(videoId);

     if(!video)
     {
        throw new ApiError(404, "Video not found");
     }
       
    const incView = await Video.findByIdAndUpdate(videoId,
      {
         $inc:{views:1}
      },
      {
         new:true
      }
     )

     if(!incView)
     {
         throw new ApiError(404, "Video not found");
     }


     return res.status(200).
   json(
       new ApiResponse(200,incView,"togglePublishStatus successfuly")
   )

})

const  getVideoLikeCount =asyncHandler(async(req,res)=>{
         
        const {videoId}= req.params

        const response = await Like.countDocuments({video:videoId})


        return  res.status(200).
        json(new ApiResponse(200,response,"LikeCount successfully counted"))



})


const  getlikedstatus =asyncHandler(async(req,res)=>{

           const likedBy=req.user._id
          const {videoId} =req.params

       const response = await Like.exists({video:videoId,likedBy:likedBy})
      
        const data = !!response;

      return res.status(200).
      json(new ApiResponse(200,data,"likedstatus fetched"))
})




export {getAllVideos,publishAVideo,getVideoById,updateVideo,deleteVideo,togglePublishStatus,incrementVideoView,getVideoLikeCount,getlikedstatus}