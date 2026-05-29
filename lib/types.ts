export interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export type PetGender = "male" | "female";
export type ReminderType =
  | "vaccine"
  | "deworming"
  | "feeding"
  | "vet_visit"
  | "medication"
  | "custom";
export type DiaryMood = "happy" | "calm" | "sad" | "excited" | "playful" | "lazy";
export type MedicalRecordType = "visit" | "surgery" | "test" | "medication";

export interface Pet {
  id: string;
  user_id: string;
  name: string;
  avatar_url: string | null;
  birthday: string;
  gender: PetGender;
  breed: string;
  color: string | null;
  weight: number | null;
  microchip_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface WeightRecord {
  id: string;
  pet_id: string;
  weight: number;
  recorded_at: string;
  notes: string | null;
  created_at: string;
}

export interface VaccineRecord {
  id: string;
  pet_id: string;
  vaccine_name: string;
  administered_date: string;
  next_due_date: string | null;
  clinic: string | null;
  notes: string | null;
  created_at: string;
}

export interface MedicalRecord {
  id: string;
  pet_id: string;
  title: string;
  description: string | null;
  record_type: MedicalRecordType;
  record_date: string;
  clinic: string | null;
  attachments: string[];
  created_at: string;
}

export interface FeedingRecord {
  id: string;
  pet_id: string;
  food_name: string;
  amount: string | null;
  fed_at: string;
  notes: string | null;
}

export interface DiaryEntry {
  id: string;
  pet_id: string;
  user_id: string;
  title: string | null;
  content: string | null;
  photos: string[];
  videos: string[];
  mood: DiaryMood | null;
  entry_date: string;
  created_at: string;
}

export interface Reminder {
  id: string;
  user_id: string;
  pet_id: string;
  pet_name?: string;
  pet_avatar?: string | null;
  reminder_type: ReminderType;
  title: string;
  description: string | null;
  due_date: string;
  repeat_interval: "daily" | "weekly" | "monthly" | "yearly" | null;
  is_completed: boolean;
  notification_sent: boolean;
  created_at: string;
}

export type DashboardData = {
  pets: Pet[];
  reminders: Reminder[];
  recentMemories: DiaryEntry[];
  upcomingVaccines: VaccineRecord[];
};

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
