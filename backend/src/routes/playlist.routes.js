

import  {Router} from "express";
import { verifyjwt } from "../middlewares/auth.middleware.js";
import  {createPlaylist,getPlaylistById,getUserPlaylists,addVideoToPlaylists,removeVideoFromPlaylist,deletePlaylist,updatePlaylist}  from "../controllers/playlist.controller.js"
const router =Router();

router.route('/').post(verifyjwt,createPlaylist);

router.route('/:userId').get(verifyjwt,getUserPlaylists)

router.route('/:playlistId').get(verifyjwt,getPlaylistById);

router.route('/:playlistId/videos/:videoId').post(verifyjwt,addVideoToPlaylists);
router.route('/:playlistId/videos/:videoId').delete(verifyjwt,removeVideoFromPlaylist);
router.route('/:playlistId').delete(verifyjwt,deletePlaylist);
router.route('/:playlistId').patch(verifyjwt,updatePlaylist);


export default router;