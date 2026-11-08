

import  {Router} from "express";
import { verifyjwt } from "../middlewares/auth.middleware.js";
import  {createPlaylist,getPlaylistById,getUserPlaylists,addVideoToPlaylist,removeVideoFromPlaylist,deletePlaylist,updatePlaylist}       from "../"
const router =Router();

router.route('/').post(verifyjwt,createPlaylist);

router.route('/user').get(verifyjwt,getUserPlaylists)

router.route('/:playlistId').get(verifyjwt,getPlaylistById);

router.route('/:playlistId/videos/:videoId').post(verifyjwt,addVideoToPlaylist);
router.route('/:playlistId/videos/:videoId').delete(verifyjwt,removeVideoFromPlaylist);
router.route('/:playlistId').delete(verifyjwt,deletePlaylist);
router.route('/:playlistId').patch(verifyjwt,updatePlaylist);


export default router;