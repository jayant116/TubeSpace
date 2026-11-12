import { Router  } from "express";
import {toggleSubscription,getUserChannelSubscribers,getSubscribedChannels} from "../controllers/subscription.controller.js"
import { verifyjwt } from "../middlewares/auth.middleware.js";

const router = Router();


router.route("/getUserChannelSubscribers/:userId")
    .get(verifyjwt,getUserChannelSubscribers);

router.route('/getSubscribedChannels').get(verifyjwt,getSubscribedChannels)

router.route("/toggleSubscription/:channel_Id")
    .post(verifyjwt, toggleSubscription);

export default router;