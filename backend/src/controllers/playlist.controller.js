import {Playlist} from "../models/playlist.model.js"
import {Video} from "../models/video.model.js"
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const createPlaylist = asyncHandler(async (req, res) => {
    const {name, description} = req.body

    //TODO: create playlist
      if(!name?.trim())
      {
       throw new ApiError(400, "Playlist name is required");
      }
      if (!description?.trim()) {
        throw new ApiError(400, "Playlist description is required");
      }
            
    const userplaylist= await Playlist.create({
        name,
        description,
        videos:[],
        owner:req.user._id
     })

   if(!userplaylist)
   {
    throw new ApiError(500, "Failed to create playlist");
   }
    

    return res.status(201).
    json(
        new ApiResponse(201,userplaylist,"Playlist created successfuly")
    )

})


const  getUserPlaylists =asyncHandler(async (req, res) => {
    const userId = req.user._id
    //TODO: get user playlists

  

   const   playlists=await Playlist.find({
        owner:userId
    })
    
     
    return res.status(200).
    json(
        new ApiResponse(200, playlists,"User playlists fetched successfully")
    )


})

const getPlaylistById = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    //TODO: get playlist by id
 


   const playlist= await Playlist.findById(playlistId).populate("videos");

   if (!playlist) {
    throw new ApiError(404, "Playlist not found");
}

   return res.status(200).
    json(
        new ApiResponse(200, playlist,"playlists videos fetched successfully")
    )



})

const addVideoToPlaylists = asyncHandler(async (req, res) => {

    const {playlistId, videoId} = req.params
     
    const video=await Video.findById(videoId);
    const playlist =await Playlist.findById(playlistId);

    if (playlist.videos.some(id => id.toString() === videoId)) {
    throw new ApiError(409, "Video already exists in playlist");
   }

     if (!playlist) {
    throw new ApiError(404, "Playlist not found");
     }
    if(!video) throw new ApiError(404, "Video not found");
     
     
     if(req.user._id.toString()!==playlist.owner.toString())
     {
          throw new ApiError(403, "Unauthorized request");
     }
      

   const addVideo= await Playlist.findByIdAndUpdate(playlistId,
        {
            $push:{
                videos:videoId
            }
        },
        {
            new :true
        }
    )

    if(!addVideo)
    {
       throw new ApiError(404, "Playlist not found");
        
    }

    return res.status(200).
    json(
        new ApiResponse(200, addVideo, "Video added to playlist successfully")
    )

})

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const {playlistId, videoId} = req.params
    // TODO: remove video from playlist
    const video=await Video.findById(videoId);
    const playlist =await Playlist.findById(playlistId);

     if (!playlist) {
    throw new ApiError(404, "Playlist not found");
     }
    if(!video) throw new ApiError(404, "Video not found");
     
     
     if(req.user._id.toString()!==playlist.owner.toString())
     {
          throw new ApiError(403, "Unauthorized request");
     }
     
     
     const removeVideo= await Playlist.findByIdAndUpdate(playlistId,
        {
            $pull:{
                videos:videoId
            }
        },
        {
            new :true
        }
    )

    if (removeVideo.deletedCount === 0) {
    throw new ApiError(404, "Video removal failed");
    }

   
    return res.status(200).
    json(
        new ApiResponse(200,removeVideo, "remove Video successfully")
    )

})


const deletePlaylist = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    // TODO: delete playlist
     
    const playlist =await Playlist.findById(playlistId);

    if (!playlist) {
    throw new ApiError(404, "Playlist not found");
     }
    
     if(playlist.owner.toString()!==req.user._id.toString())
     {
          throw new ApiError(403, "Unauthorized request");
     }

    const deleteplaylist =await Playlist.deleteOne({_id:playlistId});


    if (deleteplaylist.deletedCount === 0) {
    throw new ApiError(404, "playlist deletion failed");
    }


     return res.status(200).
    json(
        new ApiResponse(200,deleteplaylist, "remove Video successfully")
    )


})


const updatePlaylist = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    const {name, description} = req.body
    //TODO: update playlist
    
    const playlist = await Playlist.findById(playlistId);

    if (!playlist) {
        throw new ApiError(404, "Playlist not found");
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Unauthorized request");
    }

    const updateField={};

    if(name?.trim()) updateField.name=name;
    if(description?.trim()) updateField.description=description;
     
    if (Object.keys(updateField).length === 0) {
    throw new ApiError(400, "At least one field is required");
    }

    const updatedetails=await Playlist.findByIdAndUpdate(playlistId,
        {
            $set:updateField
        },
        {
            new:true,
            runValidators: true
        }
    )

    if(!updatedetails)
    {
      throw new ApiError(400,"Playlist updated successfully")
    }

    return res.status(200).
    json(
        new ApiResponse(200,updatedetails,"remove Video successfully")
    )
   
})





export {createPlaylist,getPlaylistById,getUserPlaylists,addVideoToPlaylists,removeVideoFromPlaylist,deletePlaylist,updatePlaylist}