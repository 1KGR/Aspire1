import mongoose, { Schema, model, models } from 'mongoose';

const opts = { timestamps: true, strict: false };

export const UserModel = models.User || model('User', new Schema({
  _id: String,
  email: { type: String, unique: true, sparse: true },
  phone: { type: String, unique: true, sparse: true },
  firebaseUid: { type: String, unique: true, sparse: true },
  name: String,
  uiLanguage: { type: String, default: 'en' },
  learningLanguage: { type: String, default: 'ta' },
  knowledgeLevel: { type: String, default: 'intermediate' },
  dailyStudyMinutes: { type: Number, default: 90 },
  targetYear: Number,
  onboardingCompleted: { type: Boolean, default: false },
}, opts));

export const UserSessionModel = models.UserSession || model('UserSession', new Schema({
  token: { type: String, required: true, unique: true },
  userId: { type: String, required: true, index: true },
  provider: { type: String, default: 'jwt' },
  firebaseUid: String,
  expiresAt: { type: Date, required: true, index: true },
}, opts));

export const OtpRecordModel = models.OtpRecord || model('OtpRecord', new Schema({
  contact: { type: String, required: true, unique: true },
  otp: String,
  expiresAt: Date,
  attempts: { type: Number, default: 0 },
}, opts));

export const ProfileModel = models.Profile || model('Profile', new Schema({
  userId: { type: String, required: true, unique: true },
  displayName: String,
  avatarUrl: String,
  bio: String,
  state: String,
  district: String,
  educationLevel: String,
  workingStatus: String,
}, opts));

export const UserPreferenceModel = models.UserPreference || model('UserPreference', new Schema({
  userId: { type: String, required: true, unique: true },
  notificationsEnabled: { type: Boolean, default: true },
  examWatchEnabled: { type: Boolean, default: true },
  quietHoursStart: String,
  quietHoursEnd: String,
  pushToken: String,
}, opts));

export const ExamTargetModel = models.ExamTarget || model('ExamTarget', new Schema({
  userId: { type: String, required: true, index: true },
  examId: String,
  examCode: String,
  examName: String,
  targetDate: Date,
  priority: { type: Number, default: 1 },
}, opts));

export const DailyPlanModel = models.DailyPlan || model('DailyPlan', new Schema({
  userId: { type: String, required: true, index: true },
  date: { type: String, required: true },
  totalTasks: { type: Number, default: 0 },
  completed: { type: Number, default: 0 },
  data: Schema.Types.Mixed,
}, opts));

export const KnowledgeProgressModel = models.KnowledgeProgress || model('KnowledgeProgress', new Schema({
  userId: { type: String, required: true, index: true },
  topicId: { type: String, required: true },
  status: { type: String, default: 'not_started' },
  score: Number,
  lastStudied: Date,
  data: Schema.Types.Mixed,
}, opts));

export const PracticeSessionModel = models.PracticeSession || model('PracticeSession', new Schema({
  userId: { type: String, required: true, index: true },
  examId: String,
  topicId: String,
  mode: String,
  totalQ: Number,
  correct: Number,
  score: Number,
  timeTakenMs: Number,
  data: Schema.Types.Mixed,
}, opts));

export const QuestionAttemptModel = models.QuestionAttempt || model('QuestionAttempt', new Schema({
  userId: { type: String, required: true, index: true },
  questionId: { type: String, index: true },
  sessionId: String,
  selectedOpt: Number,
  isCorrect: Boolean,
  timeTakenMs: Number,
  source: String,
}, opts));

export const MistakeModel = models.Mistake || model('Mistake', new Schema({
  userId: { type: String, required: true, index: true },
  questionId: String,
  topicId: String,
  diagnosisType: String,
  resolved: { type: Boolean, default: false, index: true },
  resolvedAt: Date,
  data: Schema.Types.Mixed,
}, opts));

export const MockAttemptModel = models.MockAttempt || model('MockAttempt', new Schema({
  userId: { type: String, required: true, index: true },
  examId: String,
  score: Number,
  percentile: Number,
  timeTakenMs: Number,
  data: Schema.Types.Mixed,
}, opts));

export const AcademyDocModel = models.AcademyDoc || model('AcademyDoc', new Schema({
  userId: { type: String, required: true, index: true },
  fileId: { type: String, unique: true },
  fileName: String,
  mimeType: String,
  sizeBytes: Number,
  status: { type: String, default: 'UPLOADED', index: true },
  storagePath: String,
  topicsExtracted: { type: Number, default: 0 },
  topicsMapped: { type: Number, default: 0 },
  errorMessage: String,
  data: Schema.Types.Mixed,
}, opts));

export const ExamSourceModel = models.ExamSource || model('ExamSource', new Schema({
  _id: String,
  organization: String,
  examId: { type: String, index: true },
  sourceType: String,
  title: String,
  titleTa: String,
  url: String,
  publishedAt: Date,
  lastCheckedAt: Date,
  lastChangedAt: Date,
  contentHash: String,
  verificationStatus: { type: String, default: 'PENDING' },
  contentVersion: String,
  data: Schema.Types.Mixed,
}, opts));

export const ExamChangeModel = models.ExamChange || model('ExamChange', new Schema({
  sourceId: String,
  examId: { type: String, index: true },
  examCode: String,
  changeType: String,
  titleEn: String,
  titleTa: String,
  descriptionEn: String,
  descriptionTa: String,
  previousValue: String,
  newValue: String,
  effectiveDate: String,
  urgencyDays: Number,
  detectedAt: { type: Date, default: Date.now, index: true },
}, opts));

export const NotificationModel = models.Notification || model('Notification', new Schema({
  userId: { type: String, required: true, index: true },
  examId: String,
  type: String,
  titleEn: String,
  titleTa: String,
  bodyEn: String,
  priority: { type: String, default: 'NORMAL' },
  read: { type: Boolean, default: false, index: true },
  readAt: Date,
  actionTakenAt: Date,
  data: Schema.Types.Mixed,
}, opts));

export const DeletionJobModel = models.DeletionJob || model('DeletionJob', new Schema({
  userId: { type: String, required: true, index: true },
  stage: { type: String, default: 'CREATED' },
  failedStage: String,
  errorMessage: String,
  recordsPurgedCount: { type: Number, default: 0 },
  filesPurgedCount: { type: Number, default: 0 },
  verifiedEmpty: { type: Boolean, default: false },
  stagesCompleted: [String],
}, opts));

export const AiUsageLogModel = models.AiUsageLog || model('AiUsageLog', new Schema({
  userId: { type: String, required: true, index: true },
  endpoint: String,
  model: String,
  latencyMs: Number,
  tokensEstimate: { type: Number, default: 0 },
  cached: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now, index: true },
}, opts));
