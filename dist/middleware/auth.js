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
exports.verifyAuth = void 0;
const firebase_admin_1 = __importDefault(require("../config/firebase-admin"));
const verifyAuth = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            return res.status(401).json({ message: "Unauthorized" });
        const token = authHeader.split(" ")[1]; // Bearer <token>
        const decoded = yield firebase_admin_1.default.auth().verifyIdToken(token);
        req.userEmail = decoded.email;
        req.firebaseUid = decoded.uid;
        req.userId = decoded.uid;
        next();
    }
    catch (err) {
        console.error("verifyAuth Error:", err);
        res.status(401).json({ message: "Invalid or expired token" });
    }
});
exports.verifyAuth = verifyAuth;
