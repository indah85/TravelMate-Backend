import express from "express";
import Favorite from "../models/Favorite.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();


// ======================================
// GET USER FAVORITES
// ======================================

router.get("/", protect, async (req, res) => {
  try {
    const favorites = await Favorite.find({
      user: req.user._id,
    })
      .populate("destination")
      .sort({ createdAt: -1 });

    const destinations = favorites.map(
      (favorite) => favorite.destination
    );

    res.json(destinations);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil favorite",
    });
  }
});


// ======================================
// ADD FAVORITE
// ======================================

router.post("/:destinationId", protect, async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndUpdate(
      {
        user: req.user._id,
        destination: req.params.destinationId,
      },
      {
        user: req.user._id,
        destination: req.params.destinationId,
      },
      {
        upsert: true,
        new: true,
      }
    );

    res.status(201).json({
      message: "Destinasi ditambahkan ke favorite",
      favorite,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menambahkan favorite",
    });
  }
});


// ======================================
// REMOVE FAVORITE
// ======================================

router.delete("/:destinationId", protect, async (req, res) => {
  try {
    await Favorite.findOneAndDelete({
      user: req.user._id,
      destination: req.params.destinationId,
    });

    res.json({
      message: "Destinasi dihapus dari favorite",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal menghapus favorite",
    });
  }
});

export default router;