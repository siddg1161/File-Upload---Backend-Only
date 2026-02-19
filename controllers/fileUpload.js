const File= require("../models/File");
const cloudinary = require('cloudinary').v2

//localfileupload => handler func

exports.localFileUpload = async (req,res) => {
    try{
        //fetch file
        const file = req.files.file;

        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;

        file.mv(path,(err) => {
            console.log(err);
        });

        res.json({
            success:true,
            message:"Local file uploaded successfully"
        });
    }
    catch(error)
    {
        console.log(error);
    }
}

function isFileTypeSupported(type,supportedTypes)
{
    return supportedTypes.includes(type);
}

async function uploadFileToCloudinary(file,folder,quality) {
    const options={folder};
    
    if(quality)
    {
        options.quality=quality;
    }

    options.resource_type="auto";
    return await cloudinary.uploader.upload(file.tempFilePath , options);
}

//image upload => hnadler func
exports.imageUpload = async (req,res) => {
    try{
        //data fetch
        const{name,tags,email} = req.body;

        const file= req.files.imageFile;

        //validation
        const supportedTypes= ["jpg","jpeg","png"];
        const fileType= file.name.split('.')[1].toLowerCase();

        if(!isFileTypeSupported(fileType,supportedTypes))
        {
            return res.status(400).json ({
                success:false,
                message:"File format not supported"
            })
        }
        
        //file fromate supported so upload to cloudinary
        const response=await uploadFileToCloudinary(file,"Siddharth");

        //db me entry
        
        const fileData = await File.create ({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        })
        

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:"image Uploaded succesfully"
        })
    }
    catch(error)
    {
       console.error(error);
       res.status(400).json({
        success:false,
        message:'Somehing wen wrong',
       })
    }
}

//videoUplod Handler
exports.videoUpload = async (req,res) => {
    try{
        //fetch data
        const{name,tags,email} = req.body;

        const file= req.files.videoFile;

        //validation
        const supportedTypes= ["mp4","mov"];
        const fileType= file.name.split('.')[1].toLowerCase();

         if(!isFileTypeSupported(fileType,supportedTypes))
        {
            return res.status(400).json ({
                success:false,
                message:"File format not supported"
            })
        }
        
        //file fromate supported so upload to cloudinary
        const response=await uploadFileToCloudinary(file,"Siddharth");

        //db me entry
        
        const fileData = await File.create ({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        })

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:"video Uploaded succesfully"
        })
    }
    catch(error)
    {
        console.error(error);
       res.status(400).json({
        success:false,
        message:'Somehing wen wrong',
       })
    }
}

//imageSize reducer handler
exports.imageSizeReducer = async(req,res) => {
    try{
        //data fetch
        const{name,tags,email} = req.body;

        const file= req.files.imageFile;

        //validation
        const supportedTypes= ["jpg","jpeg","png"];
        const fileType= file.name.split('.')[1].toLowerCase();

        if(!isFileTypeSupported(fileType,supportedTypes))
        {
            return res.status(400).json ({
                success:false,
                message:"File format not supported"
            })
        }
        
        //file fromate supported so upload to cloudinary
        const response=await uploadFileToCloudinary(file,"Siddharth",30);

        //db me entry
        
        const fileData = await File.create ({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        })
        

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:"image size reduced succesfully"
        })
    }
    catch(error)
    {
        console.error(error);
       res.status(400).json({
        success:false,
        message:'Somehing wen wrong',
       });
    }
}