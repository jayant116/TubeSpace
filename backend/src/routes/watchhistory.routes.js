import {Router} from "express"

import {addVideoToWatchHistory,getWatchHistory,removeVideoFromWatchHistory,clearWatchHistory} from "../controllers/watchhistory.controller.js"
import { verifyjwt } from "../middlewares/auth.middleware.js"

const router=Router()

router.route('/').get(verifyjwt,getWatchHistory)
router.route('/addVideoToWatchHistory/:videoId').post(verifyjwt,addVideoToWatchHistory)
router.route('/removeVideoFromWatchHistory/:videoId').delete(verifyjwt,removeVideoFromWatchHistory)
router.route('/clearWatchHistory').delete(verifyjwt,clearWatchHistory)


export default router