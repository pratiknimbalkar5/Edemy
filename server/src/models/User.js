import mongoose from 'mongoose';
import { createDualModel } from '../storage/modelProxy.js';

const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    certificateName: {
      type: String,
      default: '',
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    notificationEmail: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    notificationsEnabled: {
      type: Boolean,
      default: true,
    },
    passwordHash: {
      type: String,
      select: false,
      default: '',
    },
    authProvider: {
      type: String,
      enum: ['clerk', 'local'],
      default: 'local',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    roadmapProgress: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

const MongooseUser = mongoose.models.User || mongoose.model('User', userSchema);
const User = createDualModel(MongooseUser, 'users', {
  hiddenFields: ['passwordHash'],
  normalizeDoc(doc) {
    doc.email = String(doc.email || '').trim().toLowerCase();
    doc.role = doc.role || 'student';
    doc.authProvider = doc.authProvider || 'local';
    if (!doc.roadmapProgress || typeof doc.roadmapProgress !== 'object') {
      doc.roadmapProgress = {};
    }
  },
});
export default User;
