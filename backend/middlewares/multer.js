import multer from "multer";

const storage = multer.memoryStorage();

const singleUpload = multer({ storage }).single("file"); // expecting field name 'file'

export default singleUpload;