import { Router  } from "express";
import {toggleSubscription,getUserChannelSubscribers,getSubscribedChannels,SubscribedStatus} from "../controllers/subscription.controller.js"
import { verifyjwt } from "../middlewares/auth.middleware.js";

const router = Router();


router.route("/getUserChannelSubscribers/:userId")
    .get(verifyjwt,getUserChannelSubscribers);

router.route('/getSubscribedChannels').get(verifyjwt,getSubscribedChannels)

router.route("/toggleSubscription/:channel_Id")
    .post(verifyjwt, toggleSubscription);

 router.route("/SubscribedStatus/:channel_Id")
    .get(verifyjwt, SubscribedStatus);  



export default router; 