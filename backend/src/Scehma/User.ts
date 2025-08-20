
import { Document, model, models, Schema, Model } from "mongoose";

export interface IUser extends Document {
  clerkId?: string; 
  username?: string;
  email?: string;
  role: "user" | "manager";
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema = new Schema<IUser>({
  clerkId: { type: String, index: true, unique: true, sparse: true },
  username: { type: String },
  email: { type: String },
  role: { type: String, enum: ["user", "manager"], default: "user" }
}, { timestamps: true });

const UserModel: Model<IUser> = (models.User as Model<IUser>) || model<IUser>("User", UserSchema);
export default UserModel;
