"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const PlaceSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
}, { _id: false });
const TourPackageSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    shortDescription: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    startingLocation: {
        type: String,
        required: true,
    },
    destination: {
        type: String,
        required: true,
    },
    durationDays: {
        type: Number,
        required: true,
    },
    durationNights: {
        type: Number,
        required: true,
    },
    departureDate: {
        type: Date,
        required: true,
    },
    returnDate: {
        type: Date,
        required: true,
    },
    departureTime: {
        type: String,
    },
    returnTime: {
        type: String,
    },
    pickupPoint: {
        type: String,
    },
    price: {
        type: Number,
        required: true,
    },
    discountedPrice: {
        type: Number,
    },
    seatLimit: {
        type: Number,
        default: 0,
    },
    bookedSeats: {
        type: Number,
        default: 0,
    },
    coverImage: {
        type: String,
        required: true,
    },
    places: {
        type: [PlaceSchema],
        default: [],
    },
    contactNumbers: {
        type: [String],
        default: [],
    },
    transport: {
        type: {
            type: String,
            enum: ["Bus", "Train", "Flight", "Boat", "Private Car"],
            required: true,
        },
        details: {
            type: String,
        },
    },
}, {
    timestamps: true,
});
const TourPackage = mongoose_1.default.models.TourPackage ||
    mongoose_1.default.model("TourPackage", TourPackageSchema);
exports.default = TourPackage;
