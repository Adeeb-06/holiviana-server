"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTourPackage = exports.updateTourPackage = exports.getTourPackageById = exports.getAllTourPackages = exports.createTourPackage = void 0;
const TourPackage_1 = __importDefault(require("../models/TourPackage"));
const createTourPackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, slug, shortDescription, startingLocation, destination, durationDays, durationNights, departureDate, returnDate, price, coverImage, transport, } = req.body;
        // Validate required fields
        if (!title ||
            !slug ||
            !shortDescription ||
            !startingLocation ||
            !destination ||
            !durationDays ||
            !durationNights ||
            !departureDate ||
            !returnDate ||
            !price ||
            !coverImage ||
            !(transport === null || transport === void 0 ? void 0 : transport.type)) {
            return res.status(400).json({
                message: "Validation Error: Please provide all required fields.",
            });
        }
        const newPackage = new TourPackage_1.default(req.body);
        const savedPackage = yield newPackage.save();
        res.status(201).json(savedPackage);
    }
    catch (error) {
        console.error("Error creating tour package:", error);
        // Handle mongoose duplicate key error (e.g. slug)
        if (error.code === 11000) {
            return res.status(400).json({ message: "A package with this slug already exists." });
        }
        res.status(500).json({ message: "Failed to create tour package", error: error.message });
    }
});
exports.createTourPackage = createTourPackage;
const getAllTourPackages = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const packages = yield TourPackage_1.default.find().select({
            _id: 1,
            title: 1,
            slug: 1,
            shortDescription: 1,
            coverImage: 1,
            destination: 1,
            durationDays: 1,
            departureDate: 1,
            returnDate: 1,
            price: 1,
            seatLimit: 1,
        });
        res.status(200).json(packages);
    }
    catch (error) {
        console.error("Error fetching tour packages:", error);
        res.status(500).json({ message: "Failed to fetch tour packages", error: error.message });
    }
});
exports.getAllTourPackages = getAllTourPackages;
const getTourPackageById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const tourPackage = yield TourPackage_1.default.findById(id);
        if (!tourPackage) {
            return res.status(404).json({ message: "Tour package not found" });
        }
        res.status(200).json(tourPackage);
    }
    catch (error) {
        console.error("Error fetching tour package:", error);
        res.status(500).json({ message: "Failed to fetch tour package", error: error.message });
    }
});
exports.getTourPackageById = getTourPackageById;
const updateTourPackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const updatedPackage = yield TourPackage_1.default.findByIdAndUpdate(id, { $set: req.body }, { new: true, runValidators: true });
        if (!updatedPackage) {
            return res.status(404).json({ message: "Tour package not found" });
        }
        res.status(200).json(updatedPackage);
    }
    catch (error) {
        console.error("Error updating tour package:", error);
        res.status(500).json({ message: "Failed to update tour package", error: error.message });
    }
});
exports.updateTourPackage = updateTourPackage;
const deleteTourPackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const deletedPackage = yield TourPackage_1.default.findByIdAndDelete(id);
        if (!deletedPackage) {
            return res.status(404).json({ message: "Tour package not found" });
        }
        res.status(200).json({ message: "Tour package deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting tour package:", error);
        res.status(500).json({ message: "Failed to delete tour package", error: error.message });
    }
});
exports.deleteTourPackage = deleteTourPackage;
