// models/Request.ts
import mongoose, { Document, model, models, Schema } from "mongoose";

export interface IRequest extends Document {
  title: string;
  date: string;
  currency: string;
  amount: number;
  description?: string;
  receiptUrl: string;
  status: "pending" | "approved" | "rejected";
  createdByClerkId: string;
  approvedByClerkId: string | null;
  createdAt: Date;
  updatedAt: Date | null;
}

const RequestSchema = new Schema<IRequest>(
  {
    title: { type: String, required: true },
    date: { type: String, required: true },
    currency: { type: String, required: true },
    amount: { type: Number, required: true },
    description: String,
    receiptUrl: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    createdByClerkId: { type: String, required: true },
    approvedByClerkId: { type: String, default: null },
  },
  { timestamps: true }
);

const RequestModel = (models.Request as mongoose.Model<IRequest>) || model<IRequest>("Request", RequestSchema);

export default RequestModel;

