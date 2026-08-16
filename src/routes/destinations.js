import express from "express";
import Destination from "../models/Destination.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();


// ======================================
// GET ALL DESTINATIONS
// ======================================

router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find()
      .sort({ createdAt: -1 });

    res.json(destinations);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data destinasi",
    });
  }
});

    router.get(
    "/recommendations/me",
    protect,
    async (req, res) => {
        try {
        const preferences = req.user.preferences || [];

        const filter =
            preferences.length > 0
            ? {
                tags: {
                    $in: preferences,
                },
                }
            : {};

        const recommendations =
            await Destination.find(filter)
            .sort({ rating: -1 })
            .limit(8);

        res.json(recommendations);

        } catch (error) {
        console.error(error);

        res.status(500).json({
            message:
            "Gagal mengambil rekomendasi",
        });
        }
    }
    );


// ======================================
// GET DESTINATION BY ID
// ======================================

router.get("/:id", async (req, res) => {
  try {
    const destination = await Destination.findById(
      req.params.id
    );

    if (!destination) {
      return res.status(404).json({
        message: "Destinasi tidak ditemukan",
      });
    }

    res.json(destination);

  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil detail destinasi",
    });
  }
});


// ======================================
// CREATE DESTINATION
// sementara untuk development
// ======================================

router.post("/", async (req, res) => {
  try {
    const destination = await Destination.create(
      req.body
    );

    res.status(201).json(destination);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal membuat destinasi",
    });
  }
});


// ======================================
// UPDATE DESTINATION
// ======================================

router.put("/:id", async (req, res) => {
  try {
    const destination =
      await Destination.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!destination) {
      return res.status(404).json({
        message: "Destinasi tidak ditemukan",
      });
    }

    res.json(destination);

  } catch (error) {
    res.status(500).json({
      message: "Gagal mengupdate destinasi",
    });
  }
});


// ======================================
// DELETE DESTINATION
// ======================================

router.delete("/:id", async (req, res) => {
  try {
    const destination =
      await Destination.findByIdAndDelete(
        req.params.id
      );

    if (!destination) {
      return res.status(404).json({
        message: "Destinasi tidak ditemukan",
      });
    }

    res.json({
      message: "Destinasi berhasil dihapus",
    });

  } catch (error) {
    res.status(500).json({
      message: "Gagal menghapus destinasi",
    });
  }
});


export default router;