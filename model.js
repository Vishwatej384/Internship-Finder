import mongoose from "mongoose";
export const limits = {
  title: 120,
  company: 120,
  location: 120,
  description: 5000,
};
const schema = new mongoose.Schema(
  Object.fromEntries(
    Object.entries(limits).map(([key, maxlength]) => [
      key,
      { type: String, trim: true, required: true, maxlength },
    ]),
  ),
  { timestamps: true, versionKey: false },
);
schema.index({
  title: "text",
  company: "text",
  location: "text",
  description: "text",
});
schema.index({ createdAt: -1, _id: -1 });
export default mongoose.model("Internship", schema);
