import dotenv from 'dotenv';
import ConnectDB from './db/index.js';
import { app } from './app.js';
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config({
  path: './.env',
});

ConnectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running at port : ${process.env.PORT}`);
    });
  })
  .catch(() => {
    console.log('mongodb connection failed');
  });
