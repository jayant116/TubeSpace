import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);


app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded());
app.use(express.static('public'));

app.use(cookieParser());

//router
import UserRouter from './routes/user.routes.js';
import VideoRoutes from './routes/video.routes.js';
import SubscriptionRoutes from "./routes/subscription.routes.js"
import PlaylistRoutes from './routes/playlist.routes.js';
import CommentRoutes from './routes/comment.routes.js'
import TweetRoutes from "./routes/tweet.routes.js"
import LikeRouter from "./routes/like.routes.js"
import DashboardRouter from "./routes/dashboard.rotes.js"
import WatchhistoryRouter from "./routes/watchhistory.routes.js"

app.use('/api/v1/users', UserRouter);
app.use('/api/v1/videos', VideoRoutes);
app.use('/api/v1/subscription',SubscriptionRoutes)
app.use('/api/v1/playlist',PlaylistRoutes);
app.use('/api/v1/comment',CommentRoutes);
app.use('/api/v1/tweet',TweetRoutes)
app.use('/api/v1/like', LikeRouter)
app.use('/api/v1/Dashboard', DashboardRouter)
app.use('/api/v1/Watchhistory', WatchhistoryRouter)



export { app };
