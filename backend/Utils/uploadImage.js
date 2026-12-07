import streamifier from 'streamifier';
import cloudinary from '../Config/cloudinary.js';

export const uploadImage = (buffer, folder = 'profile_pictures') =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [
          { width: 300, height: 300, crop: 'fill', gravity: 'face' },
        ]
      },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

export const deleteImage = (publicId) => cloudinary.uploader.destroy(publicId);
