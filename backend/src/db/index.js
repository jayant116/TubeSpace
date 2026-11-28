import {DB_NAME} from '../constant.js';

import mongoose from 'mongoose';
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const ConnectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );

    console.log(
      'mongoDB connected !! DB host: ${connectionInstance.connection.host}'
    );
  } catch (error) {
    console.log('mongoDB connection Failed ', error);
    process.exit(1);
  }
};

export default ConnectDB;
