import express from "express";
import { verifyAuth } from "../middleware/auth";
import {
  createTourPackage,
  getAllTourPackages,
  getTourPackageById,
  updateTourPackage,
  deleteTourPackage,
} from "../controllers/adminController";

const adminRoutes = express.Router();

adminRoutes.post("/tour-packages", verifyAuth, createTourPackage);
adminRoutes.get("/tour-packages", getAllTourPackages);
adminRoutes.get("/tour-packages/:id", verifyAuth, getTourPackageById);
adminRoutes.put("/tour-packages/:id", verifyAuth, updateTourPackage);
adminRoutes.delete("/tour-packages/:id", verifyAuth, deleteTourPackage);

export default adminRoutes;
