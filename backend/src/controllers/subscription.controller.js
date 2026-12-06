import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {Subscription} from "../models/subscription.model.js"
import { ApiResponse } from "../utils/ApiResponse.js";



const toggleSubscription  =asyncHandler(async(req,res)=>{

        const {channel_Id}=req.params
        const subscriber_Id=req.user._id

        if(!channel_Id)    throw new ApiError(400, "Channel ID is required");
        if(!subscriber_Id) throw new ApiError(400, "Subscriber ID is required");
        
        if(channel_Id==subscriber_Id)  throw new ApiError(400, "You cannot subscribe to your own channel");

        const sub= await Subscription.findOne({channel:channel_Id,subscriber:subscriber_Id})

        if(!sub)
        {
             
         const insertsub= await Subscription.create({

                channel: channel_Id,
                subscriber: subscriber_Id


            })

         if(!insertsub)
        {
             throw new ApiError(500, "Failed to subscribe");
        }
         
        return res.status(200).
        json(
            new ApiResponse(200,insertsub,"subscriber counted")
        )
        }
        else{

         const insertsub= await Subscription.deleteOne({channel:channel_Id,subscriber:subscriber_Id})
            if (insertsub.deletedCount === 0) {
            throw new ApiError(404, "Subscription not found");
            }

            return  res.status(200).
        json(
            new ApiResponse(200,insertsub,"subscriber counted")
        )

        }

})

const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    
    const {userId}=req.user

    const subscribers=await Subscription.find({
            channel: userId
    }).populate("subscriber", "username fullname avatar");
     
    if(subscribers.length === 0){
        return res.status(404).
    json(
       new ApiResponse(200,[],"getUserChannelSubscribers successfuly")
    )
     }

    return res.status(200).
    json(
      new ApiResponse(200,subscribers,"getUserChannelSubscribers successfuly")
    )


})

const getSubscribedChannels = asyncHandler(async (req, res) => {
    
       const userId=req.user._id

    const channels =await Subscription.find({
            subscriber: userId
    }).populate("channel", "username fullname avatar");
     
    if(channels.length === 0){
        return res.status(200).
    json(
       new ApiResponse(200,[]," getSubscribedChannels successfuly")
    )
     }

    return res.status(200).
    json(
      new ApiResponse(200,channels," getSubscribedChannels successfuly")
    )
})

const SubscribedStatus =asyncHandler(async (req,res)=>{
          
       const userId=  req.user._id;

       const {channel_Id} =req.params


       const response = await Subscription.findOne({subscriber:userId,channel:channel_Id})

       

       return res.status(200)
       .json( new ApiResponse(200,response,Boolean(response),"SubscribedStatus successfully fetched"))


})



export {toggleSubscription,getUserChannelSubscribers,getSubscribedChannels,SubscribedStatus}