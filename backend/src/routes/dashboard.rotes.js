import { Router } from "express";

import {getChannelStats, getChannelVideos }  from "../controllers/dashboard.controller.js"
import { verifyjwt } from "../middlewares/auth.middleware.js";

const router=Router();


router.route('/ChannelStats').get(verifyjwt,getChannelStats);
router.route('/ChannelVideos').get(verifyjwt,getChannelVideos);

export default router