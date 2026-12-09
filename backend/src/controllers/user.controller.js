import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from "../utils/ApiError.js"
import { User } from '../models/user.model.js';
import { uploudOnCloudinary } from "../utils/cloudnary.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import jwt from "jsonwebtoken"

const registerUser = asyncHandler(async (req, res) => {


        // get data from the frontend    or postman
        //validation-not empty
        //check if user exit
        //cheak for avater and cover image
        //uploud on cloudnary 
        // create user object entry in db 
        // remove password and refresh token field 
        // check for user creation
        //return response
          
     const  {fullName, email, username, password} =req.body
      if ([fullName, email, username, password].some(
         (field) => !field || field.trim() === ""
      )) {
         throw new ApiError(400, "All fields are required");
      }
     const existedUser =await User.findOne({
         $or:[{username}, {email}]
     })

     
     if(existedUser)
     {
      throw new ApiError(400,"user Already exists")
     }

     const avatarlocalfile=req.files?.avatar[0].path
     const coverlocalfile=req.files?.coverImage?.[0]?.path
     
     if(!avatarlocalfile) throw new ApiError(400,"avatar is required")
   

     const avatar=await uploudOnCloudinary(avatarlocalfile);
     const coverImage=await uploudOnCloudinary(coverlocalfile);



   
     if(!avatar)  throw new ApiError(400,"avatar is required..")

     const user = await User.create({
        fullName,                            // this is shorthand fullName:fullName
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        email, 
        password,
        username: username.toLowerCase()
     })

     if(!user) throw new ApiError(400,"user creation failed")

      const createdUser=await User.findOne(user._id).select("-password -refreshToken")

     if(!createdUser)
     {
       throw new ApiError(500, "Something went wrong while registering the user")
     }

     return res.status(200).json(
      new ApiResponse(200, createdUser, "User registered Successfully")
     )

});

const loginUser=asyncHandler(async(req,res)=>{

      // take data from req.body
      //user or gmail
      //find user
      //cheak password
      // create access and refresh token
      // send it to cookie
      //res


      const {email, username, password}=req.body
      
      if(!email && !username)
      {
         throw new ApiError(400,"username or email is required")

      }

      const user=await User.findOne({
         $or:[{username},{email}]
      }
      )

      if(!user) 
      {
         throw new ApiError(400,"user  is not registered")
      }

      const isPasswordValid = await user.isPasswordCorrect(password);
      
      if (!isPasswordValid) {
         throw new ApiError(401, "Invalid user credentials");
      }
            
      const accessToken=await user.generateAccessToken();
      const refreshToken=await user.generateRefreshToken();
       
       user.refreshToken=refreshToken
       await user.save({validateBeforeSave:false})
       
      const loggedInUser = await User.findById(user._id).
      select("-password -refreshToken")

        
      const options={
         httpOnly:true,
         secure:true
      }

      return res.status(200).
      cookie("accessToken", accessToken, options).
      cookie("refreshToken", refreshToken,options).
      json(
         new ApiResponse(200,{loggedInUser,accessToken,refreshToken},"User logged in successfully")
      )


});


  const logoutUser=asyncHandler(async(req,res)=>{

      const user=req.user;

      if(!user)
      {
         throw new ApiError(400,"dont have user access")   
      }

      await User.findOneAndUpdate(
         req.user._id,
         {
            
             $set:{
             refreshToken:undefined
            }
         },{
            new:true
         }
           )

      const options={
         httpOnly:true,
         secure:true
      }
      


      return res.status(200).
      clearCookie("accessToken",options).
      clearCookie("refreshToken",options).
      json(
         new ApiResponse(200,{},"user loged out")
      )

      

      



 })


  const refreshAccessToken= asyncHandler(async(req,res)=>{
       
   const incomingRefreshToken=req.cookies.refreshToken || req.body.refreshToken

   if(!incomingRefreshToken)
   {
      throw new ApiError(400,"unauthrized request")
   }

   const decodedToken =jwt.verify(incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET)

   const user =await User.findById(decodedToken?._id);

   if(!user)
   {
      throw new ApiError(400,"unautherized user")
   }

   if(user?.refreshToken !=incomingRefreshToken)
   {
      throw new ApiError(400,"unauthrized request")
   }

    const options={
      httpOnly:true,
      secure:true
   }

   const accessToken=await user.generateAccessToken()
   const refreshToken=await user.generateRefreshToken()
    
   user.refreshToken = refreshToken;

   await user.save({ validateBeforeSave: false });

   return res.status(200)
   .cookie("accessToken", accessToken,options)
   .cookie("refreshToken", refreshToken,options)
   .json(
      new ApiResponse(200,{accessToken,refreshToken},"Access Token refreshed")
   )

  })


  const changeCurrentPassword= asyncHandler(async (req,res)=>{
         
       const {oldPassword,newPassword} =req.body
       
       
       
        const user=await User.findById(req.user?._id)

        const isuser=User.isPasswordCorrect(oldPassword)

       if(!isuser)
       {
         throw new ApiError(400,"Invalid oldpassword")
         
       }

       user.password=newPassword
       await user.save({ validateBeforeSave: false });


       await user.save({ validateBeforeSave: false });


       return res.status(200)
       .json(new ApiResponse(200,{},"Password changed successfully"))
  })


  const getCurrentUser=asyncHandler(async(req,res)=>{
            
         const user= await User.findById(req.user?._id)

        return res.status(200)
        .json(new ApiResponse(200,{_id:user._id,avatar:user.avatar,username:user.username,fullName:user.fullName},"current user fetched successfuly"))

    })

  const updateAccountDetails=asyncHandler(async(req,res)=>{
         
         const {fullName,email}=req.body

         if(!fullName || !email)
         {
            throw new ApiError(400,"All fields are required")
         }

         const user=User.findByIdAndUpdate(req.user?._id,{
             $set:{
               fullName,
               email
             }
         }).select("-Password");
          
          return res.status(200)
          .json(new ApiResponse(200,user,"Account drtails updated successfully"))
    })
    
  const updateUserAvatar= asyncHandler(async(req,res)=>{
     
   const avatarlocalpath= req.file?.path;

   if(!avatarlocalpath)
   {
      throw new ApiError(400,"Avater file is missing")
   }

   const avatar=await uploudOnCloudinary(avatarlocalpath);

    if(!avatar.url)
    {
       throw new ApiError(400,"Error while uploading on avatar ")
    }

    const user= await User.findByIdAndUpdate(
         req.user?._id,
         {
             $set:{
               avatar:avatar.url
             }
         },
         {
           new:true
          }
      ).select("-password")

    

     return res.status(200).
     json(new ApiResponse(400,user,"avatar updated successfully"))

  })
   
 const updateUserCoverImage= asyncHandler(async(req,res)=>{
     
   const coverlocalpath= req.file?.path;

   if(!coverlocalpath)
   {
      throw new ApiError(400,"CoverImage file is missing")
   }

   const coverImage=await uploudOnCloudinary(coverlocalpath);

    if(!coverImage.url)
    {
       throw new ApiError(400,"Error while uploading on coverImage ")
    }

      const user=  await User.findByIdAndUpdate(
         req.user?._id,
         {
             $set:{
               coverImage:coverImage.url
             }
         },
         {
           new:true
          }
      ).select("-password")

    

     return res.status(200).
     json(new ApiResponse(400,user,"coverImage updated successfully"))

  })

 
 const getUserChannelProfile= asyncHandler(async(req,res)=>{
     
       const {username}=req.params

       if(!username)
       {
         throw new ApiError(400,"Username is missing")
       }

        
       const channel= await User.aggregate([

         {
            $match:{
               username:username
            } 
         },
         {
            $lookup:{
               from:"Subscription",
               localField:"_id",
               foreignField:"channel",
               as:"subscribers"
            }
           
         },
         {
            $lookup:{
               from:"Subscription",
               localField:"_id",
               foreignField:"subscriber",
               as:"subscribedTo"
            }
         },
         {
            $addFields:{
               subscribersCount:{
                  $size:"$subscribers"
               },
               channelsSubscribedToCount:{
                  $size:"$subscribedTo"
               },
               isSubscribed:{
                  $cond:{
                     if:{$in:[req.user?._id,"$subscribedTo..subscriber"]},
                     then:true,
                     else:false
                  }
               }
            }
         },
         {
            $project:{
               fullName: 1,
                username: 1,
                subscribersCount: 1,
                channelsSubscribedToCount: 1,
                isSubscribed: 1,
                avatar: 1,
                coverImage: 1,
                email: 1
            }
         }

       ])

       if(!channel?.length)
       {
          throw ApiError("Error","user profile info error")
       }

       return res.status(200).
       json(
         new ApiResponse(400,channel[0],"user profile fetched successfuly")
       )
                    
 })

 const getWatchHistory=asyncHandler(async(req,res)=>{
     
       
        const user = await User.aggregate([
            {   
            $match:{
               _id: new mongoose.Types.ObjectId(req.user._id)
            }
            },
            {
            $lookup:{
               from:"Video",
               localField:"watchHistory",
               foreignField:"_id",
               as :"watchHistory",

               pipeline:[
                  {
                      $lookup:{
                        from:"User",
                        localField:"owner",
                        foreignField:"_id",
                        as: "owner",

                        pipeline:[
                           {
                              $project:{
                                 fullName:1,
                                 username:1,
                                 avatar:1
                              }
                           }
                        ]

                      }
                  },
                  {
                     
                     $addFields: {
                        owner: {
                           $first: "$owner"
                        }
                     }
                  }
                  
               ]
            }
            }



        ])


        return res.status(200).
        json(
         new ApiResponse(400,user[0].watchHistory,"user watchHistory fateded successfuly")
        )

 })

  const getUser=asyncHandler(async(req,res)=>{

   const {ownerId} =req.params;

   
   const response  = await User.findById(ownerId)

   if(!response)
   {
      throw new ApiError(404,"owner Not found")
   }

   return res.status(200).
   json(
      new ApiResponse(200,response,"owner details fetched successfuly")
   )


  })



export { registerUser,loginUser,logoutUser,refreshAccessToken,changeCurrentPassword,updateAccountDetails,updateUserAvatar,getWatchHistory,getUserChannelProfile,updateUserCoverImage,getUser,getCurrentUser};


