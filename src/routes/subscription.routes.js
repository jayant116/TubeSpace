import { Router  } from "express";
import {toggleSubscription,getUserChannelSubscribers,getSubscribedChannels} from "../controllers/subscription.controller.js"
import { verifyjwt } from "../middlewares/auth.middleware.js";

const router = Router();


router.route("/getUserChannelSubscribers/:userId")
    .get(getUserChannelSubscribers);
router.route('/getSubscribedChannels').get(getSubscribedChannels)

router.route("/toggleSubscription/:channel_Id")
    .post(verifyjwt, toggleSubscription);

export default router;