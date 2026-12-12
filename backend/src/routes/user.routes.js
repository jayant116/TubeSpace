import {Router} from 'express';
import { registerUser } from '../controllers/user.controller.js';
import {upload} from "../middlewares/multer.middleware.js"

import {loginUser} from "../controllers/user.controller.js"
import {logoutUser} from "../controllers/user.controller.js"
import {verifyjwt}  from "../middlewares/auth.middleware.js"
import {refreshAccessToken} from "../controllers/user.controller.js"
import {changeCurrentPassword} from "../controllers/user.controller.js"
import {getCurrentUser} from "../controllers/user.controller.js"
import {updateAccountDetails} from "../controllers/user.controller.js"
import {updateUserAvatar} from "../controllers/user.controller.js"
import {getWatchHistory} from "../controllers/user.controller.js"
import { updateUserCoverImage} from "../controllers/user.controller.js"
import {getUserChannelProfile} from "../controllers/user.controller.js"
import { getUser} from '../controllers/user.controller.js';
const router = Router();
router.route('/register').post(upload.fields([
    {
       name:"avatar",
       maxCount:1
    },
    {
      name:"coverImage",
       maxCount:1
    }
]
),registerUser);


router.route('/login').post(loginUser);



//secure routes

router.route('/logout').post(verifyjwt,logoutUser);
router.route('/refresh-Token').post(refreshAccessToken);
router.route('/change-password').post(verifyjwt,changeCurrentPassword)
router.route('').patch(verifyjwt,updateAccountDetails)
router.route('/avatar').patch(verifyjwt,upload.single("avatar"),updateUserAvatar)
router.route('/cover-image').patch(verifyjwt,upload.single("coverImage"), updateUserCoverImage)
router.route('/logout').post(verifyjwt,logoutUser)
router.route('/history').get(verifyjwt,getWatchHistory)
router.route('/c/:username').get(verifyjwt,getUserChannelProfile)
router.route('/getUser/:ownerId').get(getUser)
router.route('/getCurrentUser').get(verifyjwt,getCurrentUser)
export default router;
