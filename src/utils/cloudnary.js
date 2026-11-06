import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: 'ahhjmyh4', // to be done
  api_key: '626733621578916',
  api_secret: 'w0NeH1ue6zPLM-dzv97tawTYWSQ',
});

const uploudOnCloudinary = async (localpath) => {
  try {
    if (!localpath) return null;
    const response = await cloudinary.uploader.upload(localpath, {
      resource_type: 'auto',
    });
     fs.unlinkSync(localpath);
    return response;
  } catch (error) {
    if (localpath && fs.existsSync(localpath)) {
      fs.unlinkSync(localpath);
      return null;
    }
  }
};

export { uploudOnCloudinary };
