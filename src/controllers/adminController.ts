import { Request, Response } from "express";
import TourPackage from "../models/TourPackage";

export const createTourPackage = async (req: Request, res: Response) => {
  try {
    const newPackage = new TourPackage(req.body);
    const savedPackage = await newPackage.save();
    res.status(201).json(savedPackage);
  } catch (error: any) {
    console.error("Error creating tour package:", error);
    res.status(500).json({ message: "Failed to create tour package", error: error.message });
  }
};

export const getAllTourPackages = async (req: Request, res: Response) => {
  try {
    const packages = await TourPackage.find();
    res.status(200).json(packages);
  } catch (error: any) {
    console.error("Error fetching tour packages:", error);
    res.status(500).json({ message: "Failed to fetch tour packages", error: error.message });
  }
};

export const getTourPackageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tourPackage = await TourPackage.findById(id);

    if (!tourPackage) {
      return res.status(404).json({ message: "Tour package not found" });
    }

    res.status(200).json(tourPackage);
  } catch (error: any) {
    console.error("Error fetching tour package:", error);
    res.status(500).json({ message: "Failed to fetch tour package", error: error.message });
  }
};

export const updateTourPackage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updatedPackage = await TourPackage.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedPackage) {
      return res.status(404).json({ message: "Tour package not found" });
    }

    res.status(200).json(updatedPackage);
  } catch (error: any) {
    console.error("Error updating tour package:", error);
    res.status(500).json({ message: "Failed to update tour package", error: error.message });
  }
};

export const deleteTourPackage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deletedPackage = await TourPackage.findByIdAndDelete(id);

    if (!deletedPackage) {
      return res.status(404).json({ message: "Tour package not found" });
    }

    res.status(200).json({ message: "Tour package deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting tour package:", error);
    res.status(500).json({ message: "Failed to delete tour package", error: error.message });
  }
};
