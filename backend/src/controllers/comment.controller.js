
import {Comment} from "../models/comment.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import {Video} from "../models/video.model.js"


const getVideoComments = asyncHandler(async (req, res) => {
    //TODO: get all comments for a video
    const {videoId} = req.params
    const {page = 1, limit = 10} = req.query
     
     const skipCount=(page-1)*limit;

   const allcomment= await Comment.find({video:videoId}).skip(skipCount).limit(limit).populate("owner", "username avatar").sort({ createdAt: -1 });

   return res.status(200).
   json(
    new ApiResponse(200,allcomment,"video comment fetched successfullly")

   )
 

})


const addComment = asyncHandler(async (req, res) => {
    // TODO: add a comment to a video
    const {videoId} = req.params
    const userId= req.user._id;
    const  {content}  =req.body
       

      const video=await Video.findById(videoId);

      if(!video)
      {
         throw new ApiError(400, "video not available");
      }

     if(!content?.trim()) 
     {
        throw new ApiError(400, "Comment content is required");
     }

     const addcomment= await Comment.create({
        content,
        video:videoId,
        owner:userId
     })

    if(!addcomment)
    {
            throw new ApiError(500, "Something went wrong while adding comment");
    }

    return res.status(200).json(
        new ApiResponse(200,addcomment,"comment added successfully")
    )


})



const updateComment = asyncHandler(async (req, res) => {
    //  update a comment
    
    const {commentId}=req.params
    const userId=req.user._id
    const  {content}  =req.body



    const comment=await Comment.findById(commentId);
    if(!comment)
      {
         throw new ApiError(400, "comment not available");
      }

     if(!content?.trim()) 
     {
        throw new ApiError(400, "Comment content is required");
     }

     if(comment.owner.toString() !== userId.toString())
     {
       throw new ApiError(403, "You are not authorized to update this comment");
     }

    const updatecomment= await Comment.findByIdAndUpdate(commentId,{
       $set:{content}
     },
    {   
        new: true,
    runValidators: true
    },
    )

     if(!updatecomment)
     {
        throw new ApiError(500, "Something went wrong while updating comment");
     }

    return res.status(200).json(
        new ApiResponse(200,updatecomment,"comment updated successfully")
    )

})


const deleteComment = asyncHandler(async (req, res) => {
    //  delete a comment

    const {commentId}=req.params
    const userId=req.user._id
    
    const comment=await Comment.findById(commentId);
    if(!comment)
      {
         throw new ApiError(400, "comment not available");
      }
    
     if(comment.owner.toString() !== userId.toString())
     {
       throw new ApiError(403, "You are not authorized to delete this comment");
     }


      if(comment.owner.toString() !== userId.toString())
     {
       throw new ApiError(403, "You are not authorized to update this comment");
     }

      const deletecomment= await Comment.findByIdAndDelete(commentId);


      if(!deletecomment)
      {
         throw new ApiError(500, "Something went wrong while deleting comment");
      }


      
    return res.status(200).json(
        new ApiResponse(200,deletecomment,"delete successfully")
    )


})



export {getVideoComments,addComment,updateComment,deleteComment}
