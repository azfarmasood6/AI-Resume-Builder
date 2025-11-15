import mongoose, { Schema, model } from "mongoose";

const ExperienceSchema = new Schema({
  title: String,
  company: String,
  address: String,
  startDate: String,
  endDate: String,
  summary: String,
});

const EducationSchema = new Schema({
  name: String,
  address: String,
  qualification: String,
  year: String,
});

const SkillSchema = new Schema({
  name: String,
  level: String,
});

const ResumeSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      default: "Untitled Resume",
    },
    // User's AI prompt
    prompt: String,
    // Resume content
    name: String,
    job: String,
    address: String,
    phone: String,
    email: String,
    themeColor: {
      type: String,
      default: "#0EA5E9",
    },
    summary: String,
    image: String, // Optional profile image
    experience: [ExperienceSchema],
    education: [EducationSchema],
    skills: [SkillSchema],
    // Selected template
    templateId: {
      type: String,
      default: "photo-purple-cover",
    },
    // Rich text formatted data (for future use)
    richTextData: Schema.Types.Mixed,
  },
  {
    timestamps: true,
  }
);

const Resume = mongoose.models.Resume || model("Resume", ResumeSchema);
export default Resume;