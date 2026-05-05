import { v2 as cloudinary } from "cloudinary";

import fs from "fs"


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUDNAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const cloudinaryVideoUpload = async (localfilepath) => {
    try {
        //console.log(localfilepath)
        if (!localfilepath) {
           // console.log("File Upload Failing a id Stage where !localfilepath")
            return null
        }
        const response = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_large(localfilepath,
                {
                    resource_type: "video"
                },
                (error, result) => {
                    if (error) {
                        return reject(error);
                    }

                    resolve(result)
                }
            )

        })  
       
        fs.unlinkSync(localfilepath);

        return response
    } catch (error) {
        fs.unlinkSync(localfilepath);
        console.log(error)
        return null;
          
    }
}

const cloudinaryFileUpload = async (localfilepath) =>{
    try {
        if(!localfilepath){
        return null
    }

    const response = await cloudinary.uploader.upload(localfilepath, {resource_type:"auto"})
    console.log(`File Uploaded Successfully ${response}`)

    fs.unlinkSync(localfilepath)
    return response;
    } catch (error) {
      fs.unlinkSync(localfilepath)  
      return null
    }
    
}


export { cloudinaryVideoUpload , cloudinaryFileUpload}