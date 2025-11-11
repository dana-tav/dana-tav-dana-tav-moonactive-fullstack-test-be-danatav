import mongoose, { Schema, Document } from "mongoose";

export interface IPromotion extends Document {
  promotionName: string;
  type: string;
  startDate: Date;
  endDate: Date;
  userGroupName: string;
}

const promotionSchema = new Schema<IPromotion>({
  promotionName: { type: String, required: true },
  type: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  userGroupName: { type: String, required: true },
});

export const Promotion = mongoose.model<IPromotion>("Promotion", promotionSchema);
