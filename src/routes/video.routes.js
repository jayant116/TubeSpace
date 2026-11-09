
import  { Router } from 'express';
import  {getAllVideos,publishAVideo,getVideoById,updateVideo,deleteVideo,togglePublishStatus,incrementVideoView} from '../controllers/video.controller.js'
import {verifyjwt}  from "../middlewares/auth.middleware.js"
import { upload } from '../middlewares/multer.middleware.js';

const router = Router();

router.route('/publish').post(verifyjwt,upload.fields([
    {
         name:"newvideo",
         maxCount:1
    },
    {
        name:"thumbnail",
         maxCount:1
    }
]),publishAVideo);


router.route('/getallvideos').get(getAllVideos)
router.route('/publishvideo').post(publishAVideo)
router.route('/getvideo/:videoId').get(getVideoById)
router.route('/updatevideo/:videoId').patch(verifyjwt,updateVideo)
router.route('/deletevideo/:videoId').delete(verifyjwt,deleteVideo)
router.route('/togglepublishstatus/:videoId').patch(verifyjwt,togglePublishStatus);
router.route('/:videoId/views').post(incrementVideoView)




export default router;