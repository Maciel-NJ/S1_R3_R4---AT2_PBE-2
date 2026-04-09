import createMulter from "../configs/produto.multer.js";

const uploadImage = createMulter({
    folder:'images',
    allowedTypes: ['image/jpeg', 'images/png', 'image/gif', 'image/webp'],
    fileSize: 10 * 1024 * 1024 // 10 MB
}).single('image');

export default uploadImage;

