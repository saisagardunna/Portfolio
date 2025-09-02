import { Schema, models, model } from "mongoose"

export interface IProfile {
  name: string
  profession: string
  experienceYears: string
  specialization: string
  bio1: string
  bio2: string
  skills: string // Comma-separated string
  profileImageUrl: string
}

const ProfileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true },
    profession: { type: String, required: true },
    experienceYears: { type: String, required: true },
    specialization: { type: String, required: true },
    bio1: { type: String, required: true },
    bio2: { type: String, required: true },
    skills: { type: String, required: true },
    profileImageUrl: { type: String, required: true },
  },
  { timestamps: true },
)

const Profile = models.Profile || model<IProfile>("Profile", ProfileSchema)

export default Profile
