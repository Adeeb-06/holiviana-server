import mongoose, { Schema, Document, Model } from "mongoose";


export interface IPlace {
  name: string;
}

export interface ITourPackage extends Document {
  title: string;
  slug: string;

  shortDescription: string;
  description?: string;

  startingLocation: string;
  destination: string;

  durationDays: number;
  durationNights: number;

  departureDate: Date;
  returnDate: Date;

  departureTime?: string;
  returnTime?: string;

  pickupPoint?: string;

  price: number;
  discountedPrice?: number;

  seatLimit?: number;
  bookedSeats?: number;

  coverImage: string;

  places: IPlace[];



  contactNumbers: string[];

  transport: {
    type: "Bus" | "Train" | "Flight" | "Boat" | "Private Car";
    details?: string;
  };

  createdAt: Date;
  updatedAt: Date;
}


const PlaceSchema = new Schema<IPlace>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const TourPackageSchema = new Schema<ITourPackage>(
  {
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
  },
  {
    timestamps: true,
  }
);

const TourPackage: Model<ITourPackage> =
  mongoose.models.TourPackage ||
  mongoose.model<ITourPackage>("TourPackage", TourPackageSchema);

export default TourPackage;
