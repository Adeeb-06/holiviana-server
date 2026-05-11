"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middleware/auth");
const adminController_1 = require("../controllers/adminController");
const adminRoutes = express_1.default.Router();
adminRoutes.post("/tour-packages", auth_1.verifyAuth, adminController_1.createTourPackage);
adminRoutes.get("/tour-packages", adminController_1.getAllTourPackages);
adminRoutes.get("/tour-packages/:id", adminController_1.getTourPackageById);
adminRoutes.put("/tour-packages/:id", auth_1.verifyAuth, adminController_1.updateTourPackage);
adminRoutes.delete("/tour-packages/:id", auth_1.verifyAuth, adminController_1.deleteTourPackage);
exports.default = adminRoutes;
