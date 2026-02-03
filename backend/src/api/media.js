const express = require("express");
const Busboy = require("busboy");
const Media = require("../models/media");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.post("/media", (req, res) => {
  try {
    const busboyReq = Busboy({ headers: req.headers });
    let imagePath = "";
    let imageName = "";

    busboyReq.on("file", (fieldname, file, info) => {
      const uploadsDir = path.resolve(__dirname, "..", "..", "uploads");
      if (!fs.existsSync(uploadsDir))
        fs.mkdirSync(uploadsDir, { recursive: true });
      const saveTo = path.join(uploadsDir, info.filename);
      imagePath = saveTo;
      imageName = info.filename;

      const writeStream = fs.createWriteStream(saveTo);
      file.pipe(writeStream);

      writeStream.on("error", (err) => {
        console.error("Write error:", err);
      });
    });

    busboyReq.on("finish", async () => {
      try {
        const image = await Media.create({
          imageName,
          imagePath,
        });
        res.status(201).json(image);
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to save image record" });
      }
    });

    busboyReq.on("error", (err) => {
      console.error("Busboy error:", err);
      res.status(500).json({ error: "Failed to parse upload" });
    });

    req.pipe(busboyReq);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to process upload" });
  }
});

router.get("/media/", async (req, res) => {
  try {
    const customer = await Media.findAll();
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch customer record" });
  }
});

router.get("/media/byName/:name", async (req, res) => {
  try {
    const customer = await Media.findOne({
      where: { imageName: req.params.name },
    });
    if (!customer) {
      return res.status(404).json({ error: "Customer record not found" });
    }
    const filePath = path.resolve(customer.imagePath);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found on disk" });
    }
    res.sendFile(filePath);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch customer record" });
  }
});

module.exports = router;
