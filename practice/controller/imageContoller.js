import { createAddImage } from "../service/imageService.js";

export const handleAddImage = (req, res) => {
  try {
    const file = req.files;


    if (!file || file.length === 0) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const result = createAddImage(file);

    return res
      .status(200)
      .json({ message: "File uploaded Sucessfully", fileName: result });
  } catch (error) {
    console.error("Internal Server Error", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

