'use strict';

const express = require('express');
const Database = require('better-sqlite3');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const db = new Database(process.env.EQUICARE_DB || path.join(__dirname, 'equicare.db'));
const PORT = Number(process.env.PORT || 3000);
const SESSION_DAYS = 7;
// Authentication is required by default. Explicitly enabling local access is an opt-in environment setting.

db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');
db.pragma('busy_timeout = 5000');

const now = () => new Date().toISOString();
const id = () => crypto.randomBytes(24).toString('hex');
const hash = (value) => crypto.createHash('sha256').update(value).digest('hex');

function passwordHash(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password, stored) {
  const [scheme, salt, expected] = String(stored || '').split('$');
  if (scheme !== 'scrypt' || !salt || !expected) return false;
  const actual = crypto.scryptSync(password, salt, 64).toString('hex');
  const a = Buffer.from(actual, 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

db.exec(`
CREATE TABLE IF NOT EXISTS location (
  location_id INTEGER PRIMARY KEY AUTOINCREMENT,
  zone_name TEXT NOT NULL,
  address TEXT,
  website TEXT
);
CREATE TABLE IF NOT EXISTS member (
  member_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  gender TEXT CHECK (gender IN ('Male','Female')),
  phone TEXT,
  join_date TEXT,
  membership_type TEXT CHECK (membership_type IN ('Basic','Premium'))
);
CREATE TABLE IF NOT EXISTS staff (
  staff_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  job_title TEXT,
  salary REAL CHECK (salary IS NULL OR salary >= 0),
  hire_date TEXT,
  shift TEXT CHECK (shift IN ('Morning','Evening','Night'))
);
CREATE TABLE IF NOT EXISTS stall (
  stall_id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'Available' CHECK (status IN ('Occupied','Available','Maintenance')),
  size TEXT NOT NULL DEFAULT 'Standard' CHECK (size IN ('Standard','Large'))
);
CREATE TABLE IF NOT EXISTS horse (
  horse_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  birth_date TEXT,
  breed TEXT,
  gender TEXT CHECK (gender IN ('Male','Female')),
  owner_member_id INTEGER REFERENCES member(member_id) ON DELETE SET NULL,
  stall_id TEXT UNIQUE REFERENCES stall(stall_id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active','Retired','Sold'))
);
CREATE TABLE IF NOT EXISTS event (
  event_id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_name TEXT NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('Competition','Training','Workshop','Race','Lesson')),
  event_date TEXT NOT NULL,
  location_id INTEGER REFERENCES location(location_id) ON DELETE SET NULL,
  payment REAL NOT NULL DEFAULT 0 CHECK (payment >= 0),
  status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled','Completed','Cancelled'))
);
CREATE TABLE IF NOT EXISTS inventory (
  item_id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Feed','Equipment','Medical','Cleaning')),
  quantity_in_stock INTEGER NOT NULL DEFAULT 0 CHECK (quantity_in_stock >= 0),
  reorder_level INTEGER NOT NULL DEFAULT 0 CHECK (reorder_level >= 0)
);
CREATE TABLE IF NOT EXISTS booking (
  booking_id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_type TEXT NOT NULL CHECK (booking_type IN ('Training','Veterinary','Grooming','Equipment','Lesson')),
  booking_datetime TEXT NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 60 CHECK (duration_min > 0),
  booking_status TEXT NOT NULL DEFAULT 'Pending' CHECK (booking_status IN ('Confirmed','Pending','Completed','Cancelled')),
  horse_id INTEGER REFERENCES horse(horse_id) ON DELETE SET NULL,
  member_id INTEGER REFERENCES member(member_id) ON DELETE SET NULL,
  staff_id TEXT REFERENCES staff(staff_id) ON DELETE SET NULL,
  location_id INTEGER REFERENCES location(location_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS user_account (
  user_id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  email TEXT UNIQUE,
  password_hash TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  staff_id TEXT REFERENCES staff(staff_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS role (
  role_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  description TEXT
);
CREATE TABLE IF NOT EXISTS permission (
  permission_id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  description TEXT
);
CREATE TABLE IF NOT EXISTS user_role (
  user_id INTEGER NOT NULL REFERENCES user_account(user_id) ON DELETE CASCADE,
  role_id INTEGER NOT NULL REFERENCES role(role_id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)
);
CREATE TABLE IF NOT EXISTS role_permission (
  role_id INTEGER NOT NULL REFERENCES role(role_id) ON DELETE CASCADE,
  permission_id INTEGER NOT NULL REFERENCES permission(permission_id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);
CREATE TABLE IF NOT EXISTS session (
  session_id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES user_account(user_id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS audit_log (
  audit_id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource TEXT NOT NULL,
  resource_id TEXT,
  metadata TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS horse_photo (
  photo_id INTEGER PRIMARY KEY AUTOINCREMENT,
  horse_id INTEGER NOT NULL REFERENCES horse(horse_id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  caption TEXT,
  is_primary INTEGER NOT NULL DEFAULT 0 CHECK (is_primary IN (0,1)),
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS horse_medical_record (
  medical_record_id INTEGER PRIMARY KEY AUTOINCREMENT,
  horse_id INTEGER NOT NULL REFERENCES horse(horse_id) ON DELETE CASCADE,
  record_type TEXT NOT NULL,
  visit_date TEXT NOT NULL,
  veterinarian_staff_id TEXT REFERENCES staff(staff_id) ON DELETE SET NULL,
  diagnosis TEXT,
  treatment TEXT,
  notes TEXT,
  next_due_date TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS horse_care_record (
  care_record_id INTEGER PRIMARY KEY AUTOINCREMENT,
  horse_id INTEGER NOT NULL REFERENCES horse(horse_id) ON DELETE CASCADE,
  care_type TEXT NOT NULL,
  performed_at TEXT NOT NULL,
  staff_id TEXT REFERENCES staff(staff_id) ON DELETE SET NULL,
  notes TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS horse_training_record (
  training_record_id INTEGER PRIMARY KEY AUTOINCREMENT,
  horse_id INTEGER NOT NULL REFERENCES horse(horse_id) ON DELETE CASCADE,
  staff_id TEXT REFERENCES staff(staff_id) ON DELETE SET NULL,
  training_date TEXT NOT NULL,
  training_type TEXT NOT NULL,
  progress_notes TEXT,
  rating INTEGER CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5)),
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS horse_competition (
  horse_id INTEGER NOT NULL REFERENCES horse(horse_id) ON DELETE CASCADE,
  event_id INTEGER NOT NULL REFERENCES event(event_id) ON DELETE CASCADE,
  result TEXT,
  ranking INTEGER CHECK (ranking IS NULL OR ranking > 0),
  score REAL,
  PRIMARY KEY (horse_id, event_id)
);
CREATE TABLE IF NOT EXISTS calendar_entry (
  calendar_entry_id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('Cleaning','Registration deadline','Appointment','Other')),
  start_at TEXT NOT NULL,
  end_at TEXT NOT NULL,
  horse_id INTEGER REFERENCES horse(horse_id) ON DELETE SET NULL,
  staff_id TEXT REFERENCES staff(staff_id) ON DELETE SET NULL,
  member_id INTEGER REFERENCES member(member_id) ON DELETE SET NULL,
  location_id INTEGER REFERENCES location(location_id) ON DELETE SET NULL,
  booking_id INTEGER REFERENCES booking(booking_id) ON DELETE SET NULL,
  event_id INTEGER REFERENCES event(event_id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled','Completed','Cancelled')),
  created_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS inventory_transaction (
  transaction_id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id INTEGER NOT NULL REFERENCES inventory(item_id) ON DELETE CASCADE,
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('IN','OUT','ADJUSTMENT')),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  reference TEXT,
  performed_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS member_activity (
  activity_id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id INTEGER NOT NULL REFERENCES member(member_id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL,
  description TEXT,
  activity_date TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS event_registration (
  registration_id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id INTEGER NOT NULL REFERENCES event(event_id) ON DELETE CASCADE,
  member_id INTEGER REFERENCES member(member_id) ON DELETE SET NULL,
  horse_id INTEGER REFERENCES horse(horse_id) ON DELETE SET NULL,
  rider_name TEXT,
  registration_status TEXT NOT NULL DEFAULT 'Registered' CHECK (registration_status IN ('Registered','Waitlisted','Cancelled','Completed')),
  registered_at TEXT NOT NULL,
  UNIQUE (event_id, member_id, horse_id)
);
CREATE TABLE IF NOT EXISTS competition_result (
  result_id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id INTEGER NOT NULL REFERENCES event(event_id) ON DELETE CASCADE,
  horse_id INTEGER REFERENCES horse(horse_id) ON DELETE SET NULL,
  member_id INTEGER REFERENCES member(member_id) ON DELETE SET NULL,
  result TEXT,
  ranking INTEGER CHECK (ranking IS NULL OR ranking > 0),
  score REAL,
  is_official INTEGER NOT NULL DEFAULT 0 CHECK (is_official IN (0,1)),
  verified_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  verified_at TEXT,
  notes TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS payment (
  payment_id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id INTEGER REFERENCES member(member_id) ON DELETE SET NULL,
  booking_id INTEGER REFERENCES booking(booking_id) ON DELETE SET NULL,
  event_id INTEGER REFERENCES event(event_id) ON DELETE SET NULL,
  amount REAL NOT NULL CHECK (amount >= 0),
  payment_date TEXT NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('Cash','Card','Bank Transfer','Other')),
  payment_status TEXT NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Paid','Pending','Cancelled','Refunded')),
  currency TEXT NOT NULL DEFAULT 'JOD',
  notes TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS booking_history (
  history_id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id INTEGER NOT NULL REFERENCES booking(booking_id) ON DELETE CASCADE,
  previous_status TEXT,
  new_status TEXT NOT NULL,
  changed_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  note TEXT,
  changed_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS stall_reservation (
  reservation_id INTEGER PRIMARY KEY AUTOINCREMENT,
  stall_id TEXT NOT NULL REFERENCES stall(stall_id) ON DELETE CASCADE,
  horse_id INTEGER REFERENCES horse(horse_id) ON DELETE SET NULL,
  start_at TEXT NOT NULL,
  end_at TEXT NOT NULL,
  reservation_status TEXT NOT NULL DEFAULT 'Reserved' CHECK (reservation_status IN ('Reserved','Completed','Cancelled')),
  created_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS document_record (
  document_id INTEGER PRIMARY KEY AUTOINCREMENT,
  horse_id INTEGER REFERENCES horse(horse_id) ON DELETE CASCADE,
  member_id INTEGER REFERENCES member(member_id) ON DELETE CASCADE,
  event_id INTEGER REFERENCES event(event_id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  document_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  access_scope TEXT NOT NULL DEFAULT 'Private' CHECK (access_scope IN ('Private','Staff','Administrator')),
  created_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS announcement (
  announcement_id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  published_at TEXT,
  is_published INTEGER NOT NULL DEFAULT 0 CHECK (is_published IN (0,1)),
  created_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS password_reset (
  reset_id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES user_account(user_id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_booking_start ON booking(booking_datetime);
CREATE INDEX IF NOT EXISTS idx_booking_horse ON booking(horse_id);
CREATE INDEX IF NOT EXISTS idx_booking_staff ON booking(staff_id);
CREATE INDEX IF NOT EXISTS idx_booking_location ON booking(location_id);
CREATE INDEX IF NOT EXISTS idx_calendar_start ON calendar_entry(start_at);
CREATE INDEX IF NOT EXISTS idx_medical_horse ON horse_medical_record(horse_id);
CREATE INDEX IF NOT EXISTS idx_training_horse ON horse_training_record(horse_id);
CREATE INDEX IF NOT EXISTS idx_care_horse ON horse_care_record(horse_id);
CREATE INDEX IF NOT EXISTS idx_member_activity_member ON member_activity(member_id, activity_date);
CREATE INDEX IF NOT EXISTS idx_event_registration_event ON event_registration(event_id);
CREATE INDEX IF NOT EXISTS idx_competition_result_event ON competition_result(event_id);
CREATE INDEX IF NOT EXISTS idx_payment_date ON payment(payment_date);
CREATE INDEX IF NOT EXISTS idx_stall_reservation_time ON stall_reservation(stall_id, start_at, end_at);
`);

db.exec(`
CREATE TABLE IF NOT EXISTS race_schedule (
  race_schedule_id INTEGER PRIMARY KEY AUTOINCREMENT,
  horse_id INTEGER NOT NULL REFERENCES horse(horse_id) ON DELETE CASCADE,
  event_id INTEGER NOT NULL REFERENCES event(event_id) ON DELETE CASCADE,
  start_at TEXT NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 15 CHECK (duration_min > 0),
  status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled','Completed','Cancelled')),
  UNIQUE (horse_id, event_id)
);
CREATE INDEX IF NOT EXISTS idx_race_schedule_start ON race_schedule(start_at);
`);

function ensureColumn(table, column, definition) {
  const columns = db.pragma(`table_info(${table})`).map((item) => item.name);
  if (!columns.includes(column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
}

ensureColumn('horse', 'assigned_trainer_staff_id', 'TEXT REFERENCES staff(staff_id) ON DELETE SET NULL');
ensureColumn('horse', 'assigned_veterinarian_staff_id', 'TEXT REFERENCES staff(staff_id) ON DELETE SET NULL');
ensureColumn('horse', 'description', 'TEXT');
ensureColumn('horse', 'horse_code', 'TEXT');
ensureColumn('horse', 'coat_color', 'TEXT');
ensureColumn('horse', 'nationality', 'TEXT');
ensureColumn('horse', 'achievements', 'TEXT');
ensureColumn('horse', 'health_status', "TEXT DEFAULT 'Excellent'");
ensureColumn('horse', 'race_readiness', "TEXT DEFAULT 'Race Ready'");
ensureColumn('horse', 'image_url', 'TEXT');
ensureColumn('horse', 'archived_at', 'TEXT');
ensureColumn('member', 'status', "TEXT NOT NULL DEFAULT 'Active'");
ensureColumn('member', 'notes', 'TEXT');
ensureColumn('member', 'email', 'TEXT');
ensureColumn('member', 'archived_at', 'TEXT');
ensureColumn('member', 'member_code', 'TEXT');
ensureColumn('staff', 'status', "TEXT NOT NULL DEFAULT 'Active'");
ensureColumn('staff', 'archived_at', 'TEXT');
ensureColumn('staff', 'specialization', 'TEXT');
ensureColumn('staff', 'achievements', 'TEXT');
ensureColumn('staff', 'next_leave', 'TEXT');
ensureColumn('staff', 'attendance_status', "TEXT DEFAULT 'Present'");
ensureColumn('stall', 'location_id', 'INTEGER REFERENCES location(location_id) ON DELETE SET NULL');
ensureColumn('location', 'location_code', 'TEXT');
ensureColumn('event', 'start_at', 'TEXT');
ensureColumn('event', 'end_at', 'TEXT');
ensureColumn('event', 'description', 'TEXT');
ensureColumn('event', 'image_url', 'TEXT');
ensureColumn('event', 'registration_deadline', 'TEXT');
ensureColumn('event', 'capacity', 'INTEGER');
ensureColumn('event', 'archived_at', 'TEXT');
ensureColumn('event', 'event_code', 'TEXT');
ensureColumn('announcement', 'archived_at', 'TEXT');
ensureColumn('inventory', 'unit', 'TEXT');
ensureColumn('inventory', 'notes', 'TEXT');
ensureColumn('inventory', 'archived_at', 'TEXT');
ensureColumn('inventory', 'item_code', 'TEXT');
ensureColumn('booking', 'notes', 'TEXT');
ensureColumn('booking', 'created_by_user_id', 'INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL');
ensureColumn('booking', 'event_id', 'INTEGER REFERENCES event(event_id) ON DELETE SET NULL');
ensureColumn('booking', 'updated_at', 'TEXT');
ensureColumn('booking', 'created_at', 'TEXT');
ensureColumn('booking', 'booking_code', 'TEXT');
ensureColumn('booking', 'service_plan', "TEXT NOT NULL DEFAULT 'Single session'");
ensureColumn('booking', 'client_horse_name', 'TEXT');
ensureColumn('booking', 'client_horse_breed', 'TEXT');
ensureColumn('booking', 'client_horse_gender', 'TEXT');
ensureColumn('booking', 'client_horse_birth_date', 'TEXT');
ensureColumn('booking', 'client_horse_notes', 'TEXT');
ensureColumn('booking', 'rider_name', 'TEXT');
ensureColumn('booking', 'rider_birth_date', 'TEXT');
ensureColumn('booking', 'rider_gender', 'TEXT');
ensureColumn('booking', 'guardian_contact', 'TEXT');
ensureColumn('booking', 'monthly_fee', 'REAL CHECK (monthly_fee IS NULL OR monthly_fee >= 0)');
ensureColumn('booking', 'booking_fee', 'REAL CHECK (booking_fee IS NULL OR booking_fee >= 0)');
ensureColumn('user_account', 'member_id', 'INTEGER REFERENCES member(member_id) ON DELETE SET NULL');
ensureColumn('user_account', 'phone_number', 'TEXT');
ensureColumn('user_account', 'google_sub', 'TEXT');
ensureColumn('location', 'description', 'TEXT');
ensureColumn('location', 'map_url', 'TEXT');
db.exec('CREATE INDEX IF NOT EXISTS idx_booking_event ON booking(event_id)');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_location_code ON location(location_code) WHERE location_code IS NOT NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_member_code ON member(member_code) WHERE member_code IS NOT NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_horse_code ON horse(horse_code) WHERE horse_code IS NOT NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_event_code ON event(event_code) WHERE event_code IS NOT NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_inventory_code ON inventory(item_code) WHERE item_code IS NOT NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_booking_code ON booking(booking_code) WHERE booking_code IS NOT NULL');
db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_member_email ON member(email COLLATE NOCASE) WHERE email IS NOT NULL AND email != ''");
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_user_google_sub ON user_account(google_sub) WHERE google_sub IS NOT NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_user_phone ON user_account(phone_number) WHERE phone_number IS NOT NULL');

db.exec(`
CREATE TABLE IF NOT EXISTS inventory_restock (
  restock_id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id INTEGER NOT NULL REFERENCES inventory(item_id) ON DELETE CASCADE,
  requested_quantity INTEGER NOT NULL CHECK (requested_quantity > 0),
  source TEXT NOT NULL CHECK (source IN ('Manual','Automatic')),
  status TEXT NOT NULL DEFAULT 'Requested' CHECK (status IN ('Requested','Ordered','Received','Cancelled')),
  reference TEXT,
  requested_by_user_id INTEGER REFERENCES user_account(user_id) ON DELETE SET NULL,
  created_at TEXT NOT NULL,
  received_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_inventory_restock_status ON inventory_restock(status, item_id);
`);
db.exec(`
CREATE TABLE IF NOT EXISTS service_rate (
  service_code TEXT PRIMARY KEY,
  service_name TEXT NOT NULL,
  fee REAL NOT NULL CHECK (fee >= 0),
  billing_period TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
`);

const ENT = {
  locations: { table: 'location', pk: 'location_id', fields: ['location_code', 'zone_name', 'address', 'website', 'description', 'map_url'], required: ['location_code', 'zone_name'] },
  members: { table: 'member', pk: 'member_id', fields: ['member_code', 'name', 'gender', 'phone', 'join_date', 'membership_type', 'status', 'notes'], required: ['member_code', 'name'], enums: { gender: ['Male', 'Female'], membership_type: ['Basic', 'Premium', 'VIP Owner'], status: ['Active', 'Suspended', 'Archived'] } },
  staff: { table: 'staff', pk: 'staff_id', fields: ['staff_id', 'name', 'phone', 'job_title', 'salary', 'hire_date', 'shift', 'status', 'specialization', 'achievements', 'next_leave', 'attendance_status'], required: ['staff_id', 'name'], enums: { shift: ['Morning', 'Evening', 'Night'], status: ['Active', 'Archived'], attendance_status: ['Present', 'Absent', 'On Leave'] }, numbers: ['salary'] },
  stalls: { table: 'stall', pk: 'stall_id', fields: ['stall_id', 'status', 'size', 'location_id'], required: ['stall_id'], enums: { status: ['Occupied', 'Available', 'Maintenance'], size: ['Standard', 'Large'] }, numbers: ['location_id'] },
  horses: { table: 'horse', pk: 'horse_id', fields: ['horse_code', 'name', 'birth_date', 'breed', 'gender', 'coat_color', 'nationality', 'owner_member_id', 'assigned_trainer_staff_id', 'assigned_veterinarian_staff_id', 'stall_id', 'status', 'achievements', 'health_status', 'race_readiness', 'image_url', 'description'], required: ['horse_code', 'name'], enums: { gender: ['Male', 'Female'], status: ['Active', 'Retired', 'Sold'], health_status: ['Excellent', 'Good', 'Under Observation', 'In Treatment'], race_readiness: ['Race Ready', 'Training', 'Resting', 'Not Racing'] }, numbers: ['owner_member_id'] },
  events: { table: 'event', pk: 'event_id', fields: ['event_code', 'event_name', 'event_type', 'event_date', 'start_at', 'end_at', 'location_id', 'payment', 'status', 'description', 'registration_deadline', 'capacity', 'image_url'], required: ['event_code', 'event_name', 'event_type', 'event_date'], enums: { event_type: ['Competition', 'Training', 'Workshop', 'Race', 'Lesson'], status: ['Scheduled', 'Completed', 'Cancelled'] }, numbers: ['location_id', 'payment', 'capacity'] },
  inventory: { table: 'inventory', pk: 'item_id', fields: ['item_code', 'item_name', 'category', 'quantity_in_stock', 'reorder_level', 'unit', 'notes'], required: ['item_code', 'item_name', 'category'], enums: { category: ['Feed', 'Equipment', 'Medical', 'Cleaning'] }, numbers: ['quantity_in_stock', 'reorder_level'] },
  bookings: { table: 'booking', pk: 'booking_id', fields: ['booking_code', 'service_plan', 'booking_type', 'booking_datetime', 'duration_min', 'booking_status', 'horse_id', 'client_horse_name', 'client_horse_breed', 'client_horse_gender', 'client_horse_birth_date', 'client_horse_notes', 'rider_name', 'rider_birth_date', 'rider_gender', 'guardian_contact', 'monthly_fee', 'booking_fee', 'member_id', 'staff_id', 'location_id', 'event_id', 'notes'], required: ['booking_code', 'booking_type', 'booking_datetime'], enums: { service_plan: ['Single session', 'Individual training', 'Monthly owned-horse training', 'Monthly horse boarding', 'EquiCare Youth Academy (12-18)', 'Training venue rental', 'Race venue rental'], booking_type: ['Training', 'Veterinary', 'Grooming', 'Equipment', 'Lesson'], booking_status: ['Pending', 'Confirmed', 'Completed', 'Cancelled'] }, numbers: ['duration_min', 'horse_id', 'member_id', 'location_id', 'event_id', 'monthly_fee', 'booking_fee'] },
  'service-rates': { table: 'service_rate', pk: 'service_code', fields: ['service_code', 'service_name', 'fee', 'billing_period'], required: ['service_code', 'service_name', 'fee', 'billing_period'], numbers: ['fee'] },
  payments: { table: 'payment', pk: 'payment_id', fields: ['member_id', 'booking_id', 'event_id', 'amount', 'payment_date', 'payment_method', 'payment_status', 'currency', 'notes'], required: ['amount', 'payment_date', 'payment_method'], enums: { payment_method: ['Cash', 'Card', 'Bank Transfer', 'Other'], payment_status: ['Paid', 'Pending', 'Cancelled', 'Refunded'] }, numbers: ['member_id', 'booking_id', 'event_id', 'amount'], autoCreatedAt: true },
  announcements: { table: 'announcement', pk: 'announcement_id', fields: ['title', 'body', 'published_at', 'is_published'], required: ['title', 'body'], enums: {}, numbers: ['is_published'], autoCreatedAt: true },
  'calendar-entries': { table: 'calendar_entry', pk: 'calendar_entry_id', fields: ['title', 'entry_type', 'start_at', 'end_at', 'horse_id', 'staff_id', 'member_id', 'location_id', 'booking_id', 'event_id', 'status'], required: ['title', 'entry_type', 'start_at', 'end_at'], enums: { entry_type: ['Cleaning', 'Registration deadline', 'Appointment', 'Other'], status: ['Scheduled', 'Completed', 'Cancelled'] }, numbers: ['horse_id', 'member_id', 'location_id', 'booking_id', 'event_id'] },
};

const SUPPORT = {
  photos: { table: 'horse_photo', pk: 'photo_id', fields: ['file_url', 'caption', 'is_primary'], required: ['file_url'], numbers: ['is_primary'] },
  medical: { table: 'horse_medical_record', pk: 'medical_record_id', fields: ['record_type', 'visit_date', 'veterinarian_staff_id', 'diagnosis', 'treatment', 'notes', 'next_due_date'], required: ['record_type', 'visit_date'] },
  care: { table: 'horse_care_record', pk: 'care_record_id', fields: ['care_type', 'performed_at', 'staff_id', 'notes'], required: ['care_type', 'performed_at'] },
  training: { table: 'horse_training_record', pk: 'training_record_id', fields: ['staff_id', 'training_date', 'training_type', 'progress_notes', 'rating'], required: ['training_date', 'training_type'], numbers: ['rating'] },
};

const PERMISSIONS = [
  ['dashboard.view', 'View dashboard'], ['calendar.view', 'View calendar'], ['calendar.manage', 'Manage calendar'],
  ['member.portal', 'Use the customer portal'], ['member.bookings', 'Create and view own bookings'],
  ['inventory.restock', 'Manage manual and automatic restock requests'],
  ['reports.export', 'Export reports'], ['users.manage', 'Manage users and permissions'], ['staff.salary.read', 'View staff salary details'],
  ['veterinary.records.read', 'View veterinary records'], ['competition.manage', 'Manage event participants and results'], ['documents.read', 'View authorized documents'], ['documents.write', 'Manage authorized documents'],
  ...Object.keys(ENT).flatMap((key) => [[`${key}.read`, `View ${key}`], [`${key}.write`, `Manage ${key}`]]),
  ['horses.history', 'Manage horse history'],
];

const seedSecurity = db.transaction(() => {
  const insertPermission = db.prepare('INSERT OR IGNORE INTO permission (code, description) VALUES (?, ?)');
  PERMISSIONS.forEach(([code, description]) => insertPermission.run(code, description));
    db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Administrator', 'Full access to Anan');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Manager', 'Operational management access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Viewer', 'Read-only access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Super Administrator', 'Full system and security access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Stable Manager', 'Stable operations and scheduling access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Trainer', 'Training and horse care access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Veterinarian', 'Veterinary record access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Member', 'Member self-service access');
  db.prepare('INSERT OR IGNORE INTO role (name, description) VALUES (?, ?)').run('Public Visitor', 'Public information access only');

  const adminRole = db.prepare("SELECT role_id FROM role WHERE name = 'Administrator'").get().role_id;
  const managerRole = db.prepare("SELECT role_id FROM role WHERE name = 'Manager'").get().role_id;
  const viewerRole = db.prepare("SELECT role_id FROM role WHERE name = 'Viewer'").get().role_id;
  const superRole = db.prepare("SELECT role_id FROM role WHERE name = 'Super Administrator'").get().role_id;
  const stableManagerRole = db.prepare("SELECT role_id FROM role WHERE name = 'Stable Manager'").get().role_id;
  const trainerRole = db.prepare("SELECT role_id FROM role WHERE name = 'Trainer'").get().role_id;
  const vetRole = db.prepare("SELECT role_id FROM role WHERE name = 'Veterinarian'").get().role_id;
  const memberRole = db.prepare("SELECT role_id FROM role WHERE name = 'Member'").get().role_id;
  const allPermissions = db.prepare('SELECT permission_id FROM permission').all();
  const writePermissions = db.prepare("SELECT permission_id FROM permission WHERE code LIKE '%.write' OR code IN ('dashboard.view','calendar.view','calendar.manage','reports.export','horses.history')").all();
  const readPermissions = db.prepare("SELECT permission_id FROM permission WHERE code LIKE '%.read' OR code IN ('dashboard.view','calendar.view','reports.export')").all();
  const link = db.prepare('INSERT OR IGNORE INTO role_permission (role_id, permission_id) VALUES (?, ?)');
  allPermissions.forEach((p) => link.run(adminRole, p.permission_id));
  allPermissions.forEach((p) => link.run(superRole, p.permission_id));
  writePermissions.forEach((p) => link.run(managerRole, p.permission_id));
  readPermissions.forEach((p) => link.run(viewerRole, p.permission_id));
  const permissionId = (code) => db.prepare('SELECT permission_id FROM permission WHERE code = ?').get(code)?.permission_id;
  ['dashboard.view', 'calendar.view', 'calendar.manage', 'horses.read', 'horses.history', 'events.read', 'bookings.read', 'bookings.write', 'stalls.read', 'inventory.read', 'locations.read'].forEach((code) => { const value = permissionId(code); if (value) link.run(stableManagerRole, value); });
  ['dashboard.view', 'calendar.view', 'horses.read', 'horses.history', 'bookings.read', 'events.read'].forEach((code) => { const value = permissionId(code); if (value) link.run(trainerRole, value); });
  ['dashboard.view', 'calendar.view', 'horses.read', 'veterinary.records.read'].forEach((code) => { const value = permissionId(code); if (value) link.run(vetRole, value); });
  ['member.portal', 'member.bookings', 'dashboard.view', 'calendar.view', 'horses.read', 'staff.read', 'stalls.read', 'events.read', 'locations.read', 'announcements.read'].forEach((code) => { const value = permissionId(code); if (value) link.run(memberRole, value); });
  const inventoryReadId = permissionId('inventory.read');
  if (inventoryReadId) db.prepare('DELETE FROM role_permission WHERE role_id = ? AND permission_id = ?').run(memberRole, inventoryReadId);

  const admin = db.prepare("SELECT user_id FROM user_account WHERE username = 'admin'").get();
  let adminUserId;
  if (!admin) {
    const password = process.env.EQUICARE_ADMIN_PASSWORD;
    if (!password) throw new Error('Set EQUICARE_ADMIN_PASSWORD before the first server start.');
    const stamp = now();
    const info = db.prepare('INSERT INTO user_account (username, display_name, email, password_hash, created_at, updated_at) VALUES (?,?,?,?,?,?)')
      .run('admin', 'Anan Administrator', null, passwordHash(password), stamp, stamp);
    adminUserId = Number(info.lastInsertRowid);
  } else {
    adminUserId = admin.user_id;
    if (process.env.EQUICARE_ADMIN_PASSWORD) {
      db.prepare("UPDATE user_account SET password_hash = ?, is_active = 1, updated_at = ? WHERE user_id = ?")
        .run(passwordHash(process.env.EQUICARE_ADMIN_PASSWORD), now(), adminUserId);
    } else {
      db.prepare("UPDATE user_account SET is_active = 1, updated_at = ? WHERE user_id = ?").run(now(), adminUserId);
    }
  }
  db.prepare('DELETE FROM user_role WHERE user_id = ?').run(adminUserId);
  db.prepare('INSERT INTO user_role (user_id, role_id) VALUES (?, ?)').run(adminUserId, adminRole);
});
seedSecurity();

const defaultServiceRates = [
  ['club-lesson', 'Riding lesson on an Inan horse', 15, 'per session'],
  ['individual-training', 'Individual training session', 25, 'per session'],
  ['monthly-training', 'Monthly training for your horse', 180, 'per month'],
  ['monthly-boarding', 'Monthly horse boarding', 250, 'per month'],
  ['youth-academy', 'EquiCare Youth Academy', 75, 'per month'],
  ['event-entry', 'Event registration (used when an event has no fee)', 10, 'per participant'],
  ['race-entry', 'Race entry (used when a race has no fee)', 35, 'per horse'],
  ['training-venue', 'Training venue rental', 20, 'per hour'],
  ['race-venue', 'Race venue rental', 120, 'per day'],
];
const seedServiceRate = db.prepare('INSERT OR IGNORE INTO service_rate (service_code, service_name, fee, billing_period, updated_at) VALUES (?, ?, ?, ?, ?)');
defaultServiceRates.forEach((rate) => seedServiceRate.run(...rate, now()));

function seedInitialData() {
  if (db.prepare('SELECT COUNT(*) AS count FROM location').get().count) return;
  db.transaction(() => {
    const stamp = now();
    const location = db.prepare('INSERT INTO location (zone_name, address, website, description) VALUES (?, ?, ?, ?)');
    const locations = [
      location.run('Main Club', null, null, 'General club operations zone').lastInsertRowid,
      location.run('Stable Area', null, null, 'Horse stalls and daily care zone').lastInsertRowid,
      location.run('Training Arena', null, null, 'Lessons, training and competition zone').lastInsertRowid,
      location.run('Veterinary Area', null, null, 'Veterinary appointments and care zone').lastInsertRowid,
    ];
    const member = db.prepare('INSERT INTO member (name, gender, phone, join_date, membership_type, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const sara = member.run('Rider One', 'Female', null, '2026-01-10', 'Premium', 'Active', null).lastInsertRowid;
    const omar = member.run('Rider Two', 'Male', null, '2026-03-02', 'Basic', 'Active', null).lastInsertRowid;
    const staff = db.prepare('INSERT INTO staff (staff_id, name, phone, job_title, salary, hire_date, shift, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    staff.run('STAFF-0001', 'Lead Trainer', null, 'Trainer', 900, '2025-09-01', 'Morning', 'Active');
    staff.run('STAFF-0002', 'Club Veterinarian', null, 'Veterinarian', 1200, '2025-11-15', 'Evening', 'Active');
    const stall = db.prepare('INSERT INTO stall (stall_id, status, size, location_id) VALUES (?, ?, ?, ?)');
    stall.run('MAIN-01', 'Available', 'Standard', locations[1]);
    stall.run('MAIN-02', 'Available', 'Large', locations[1]);
    stall.run('MAIN-03', 'Available', 'Standard', locations[1]);
    stall.run('MAIN-04', 'Maintenance', 'Standard', locations[1]);
    const horse = db.prepare('INSERT INTO horse (name, birth_date, breed, gender, owner_member_id, assigned_trainer_staff_id, stall_id, status, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
    const sahra = horse.run('Sahra', '2018-04-12', 'Arabian', 'Female', sara, 'STAFF-0001', 'MAIN-01', 'Active', 'Arabian mare profile with training and care history.').lastInsertRowid;
    const saqr = horse.run('Saqr', '2016-02-20', 'Thoroughbred', 'Male', omar, 'STAFF-0001', 'MAIN-02', 'Active', 'Thoroughbred gelding with a scheduled veterinary review.').lastInsertRowid;
    const layla = horse.run('Layla', '2020-07-05', 'Arabian', 'Female', null, 'STAFF-0001', null, 'Active', 'Arabian mare assigned to the lesson programme.').lastInsertRowid;
    const event = db.prepare('INSERT INTO event (event_name, event_type, event_date, start_at, end_at, location_id, payment, status, description, registration_deadline, capacity) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    const showcase = event.run('Spring Showcase', 'Competition', '2027-02-14T10:00', '2027-02-14T10:00', '2027-02-14T14:00', locations[2], 50, 'Scheduled', 'Season opening competition schedule.', '2027-02-01T23:59', 20).lastInsertRowid;
    const race = event.run('Arabian Sprint Race', 'Race', '2027-03-05T15:00', '2027-03-05T15:00', '2027-03-05T17:00', locations[2], 35, 'Scheduled', 'Timed race schedule for registered riders.', '2027-02-20T23:59', 12).lastInsertRowid;
    const lessonEvent = event.run('Weekly Riding Lesson', 'Lesson', '2027-01-08T09:00', '2027-01-08T09:00', '2027-01-08T10:00', locations[2], 15, 'Scheduled', 'Group riding lesson with a trained instructor.', '2027-01-07T23:59', 8).lastInsertRowid;
    const booking = db.prepare('INSERT INTO booking (booking_type, booking_datetime, duration_min, booking_status, horse_id, member_id, staff_id, location_id, event_id, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    const training = booking.run('Training', '2027-01-05T09:00', 60, 'Confirmed', sahra, sara, 'STAFF-0001', locations[2], null, 'Flatwork session.', stamp).lastInsertRowid;
    const vet = booking.run('Veterinary', '2027-01-06T11:00', 45, 'Pending', saqr, omar, 'STAFF-0002', locations[3], null, 'Preventive veterinary appointment.', stamp).lastInsertRowid;
    const lesson = booking.run('Lesson', '2027-01-08T09:00', 60, 'Confirmed', layla, sara, 'STAFF-0001', locations[2], lessonEvent, 'Weekly riding lesson.', stamp).lastInsertRowid;
    const inventory = db.prepare('INSERT INTO inventory (item_name, category, quantity_in_stock, reorder_level, unit, notes) VALUES (?, ?, ?, ?, ?, ?)');
    const barley = inventory.run('Barley', 'Feed', 40, 10, 'kg', 'Daily feed supply.').lastInsertRowid;
    const hoofOil = inventory.run('Hoof oil', 'Medical', 3, 5, 'bottle', 'Reorder level reached.').lastInsertRowid;
    const saddlePad = inventory.run('Saddle pad', 'Equipment', 6, 2, 'piece', 'Training equipment.').lastInsertRowid;
    inventory.run('Stable disinfectant', 'Cleaning', 2, 4, 'bottle', 'Cleaning supply below reorder level.');
    const transaction = db.prepare('INSERT INTO inventory_transaction (item_id, transaction_type, quantity, reference, created_at) VALUES (?, ?, ?, ?, ?)');
    transaction.run(barley, 'IN', 50, 'Opening stock', stamp);
    transaction.run(hoofOil, 'OUT', 2, 'Care usage', stamp);
    transaction.run(saddlePad, 'IN', 6, 'Opening stock', stamp);
    db.prepare('INSERT INTO horse_photo (horse_id, file_url, caption, is_primary, created_at) VALUES (?, ?, ?, ?, ?)').run(sahra, '/img/bg-horse.jpg', 'Stable portrait', 1, stamp);
    db.prepare('INSERT INTO horse_medical_record (horse_id, record_type, visit_date, veterinarian_staff_id, diagnosis, treatment, notes, next_due_date, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(saqr, 'Routine check', '2026-12-15', 'STAFF-0002', 'Preventive review', 'Routine care', 'Next review is scheduled.', '2027-01-15', stamp);
    db.prepare('INSERT INTO horse_care_record (horse_id, care_type, performed_at, staff_id, notes, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(sahra, 'Grooming', '2026-12-20T08:00', 'STAFF-0001', 'Morning grooming completed.', stamp);
    db.prepare('INSERT INTO horse_training_record (horse_id, staff_id, training_date, training_type, progress_notes, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(sahra, 'STAFF-0001', '2026-12-18', 'Flatwork', 'Improved balance and transitions.', 4, stamp);
    db.prepare('INSERT INTO horse_competition (horse_id, event_id, result, ranking, score) VALUES (?, ?, ?, ?, ?)').run(sahra, showcase, 'Qualified', null, null);
    db.prepare('INSERT INTO event_registration (event_id, member_id, horse_id, rider_name, registration_status, registered_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(showcase, sara, sahra, 'Sara Al Khaldi', 'Registered', stamp);
    db.prepare('INSERT INTO event_registration (event_id, member_id, horse_id, rider_name, registration_status, registered_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(race, omar, saqr, 'Omar Al Najjar', 'Registered', stamp);
    db.prepare('INSERT INTO competition_result (event_id, horse_id, member_id, result, ranking, score, is_official, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(showcase, sahra, sara, 'Qualified', null, null, 0, 'Awaiting final review.', stamp);
    db.prepare('INSERT INTO payment (member_id, booking_id, event_id, amount, payment_date, payment_method, payment_status, currency, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(sara, training, null, 40, '2026-12-22', 'Cash', 'Paid', 'JOD', 'Training session payment.', stamp);
    db.prepare('INSERT INTO payment (member_id, booking_id, event_id, amount, payment_date, payment_method, payment_status, currency, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(omar, null, showcase, 50, '2026-12-22', 'Bank Transfer', 'Pending', 'JOD', 'Competition registration fee.', stamp);
    db.prepare('INSERT INTO booking_history (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(training, null, 'Confirmed', null, 'Booking created', stamp);
    db.prepare('INSERT INTO booking_history (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(vet, null, 'Pending', null, 'Booking created', stamp);
    db.prepare('INSERT INTO member_activity (member_id, activity_type, description, activity_date, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(sara, 'Membership', 'Member registration completed.', '2026-01-10', stamp);
    db.prepare('INSERT INTO member_activity (member_id, activity_type, description, activity_date, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(omar, 'Booking', 'Veterinary appointment requested.', '2027-01-06', stamp);
    db.prepare('INSERT INTO calendar_entry (title, entry_type, start_at, end_at, horse_id, staff_id, member_id, location_id, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run('Stable cleaning schedule', 'Cleaning', '2027-01-07T07:00', '2027-01-07T08:00', null, null, null, locations[1], 'Scheduled', stamp);
    db.prepare('INSERT INTO calendar_entry (title, entry_type, start_at, end_at, horse_id, staff_id, member_id, location_id, event_id, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run('Showcase registration deadline', 'Registration deadline', '2027-02-01T23:59', '2027-02-01T23:59', null, null, null, locations[2], showcase, 'Scheduled', stamp);
    db.prepare('INSERT INTO announcement (title, body, published_at, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run('Welcome to Anan', 'The stable operations centre is ready for daily care, events and member services.', stamp, 1, stamp, stamp);
    db.prepare('INSERT INTO announcement (title, body, published_at, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run('Spring showcase planning', 'Competition registration and resource planning are available from the events page.', stamp, 1, stamp, stamp);
  })();
}
function seedCompleteEquiCareData() {
  if (db.prepare("SELECT COUNT(*) AS count FROM horse WHERE horse_code = 'H-001'").get().count) return;
  db.transaction(() => {
    const stamp = now();
    [
      'horse_competition','horse_photo','horse_medical_record','horse_care_record','horse_training_record',
      'booking_history','stall_reservation','calendar_entry','event_registration','competition_result','payment',
      'member_activity','document_record','booking','horse','stall','inventory_transaction','inventory',
      'event','member','location','announcement'
    ].forEach((table) => db.prepare(`DELETE FROM ${table}`).run());
    db.prepare('DELETE FROM staff').run();

    const location = db.prepare('INSERT INTO location (location_code,zone_name,address,website,description) VALUES (?,?,?,?,?)');
    const loc = {};
    [
      ['LOC-01','Main Stable & Barn A','Al-Karak Equestrian Road, Main Wing','https://equicare-stable.vercel.app/barn-a'],
      ['LOC-02','VIP Stable & Barn B','Al-Karak Equestrian Road, North Wing','https://equicare-stable.vercel.app/barn-b'],
      ['LOC-03','Heavy Draft Barn C','Al-Karak Equestrian Road, West Wing','https://equicare-stable.vercel.app/barn-c'],
      ['LOC-04','Outdoor Jumping Arena','Al-Karak Equestrian Road, South Field','https://equicare-stable.vercel.app/arena']
    ].forEach(([code,name,address,website]) => { loc[code] = location.run(code,name,address,website,`${name} at Inan Equestrian Club`).lastInsertRowid; });

    const staff = db.prepare('INSERT INTO staff (staff_id,name,phone,job_title,salary,hire_date,shift,status) VALUES (?,?,?,?,?,?,?,?)');
    [
      ['9901045123','Dr. Tariq Al-Majali','+962795551101','Veterinarian',1400,'2022-03-15','Morning'],
      ['9882034890','Dr. Layla Haddad','+962785552202','Veterinarian',1450,'2021-09-01','Evening'],
      ['9921087654','Capt. Zaid Al-Tarawneh','+962775553303','Trainer',1100,'2023-01-10','Morning'],
      ['9952065432','Capt. Nour Al-Khatib','+962795554404','Trainer',1050,'2023-06-20','Evening'],
      ['9981098765','Omar Al-Batayneh','+962785555505','Groom',600,'2024-02-01','Morning'],
      ['9992011223','Rami Al-Dmour','+962775556606','Groom',600,'2024-05-15','Night']
    ].forEach((r) => staff.run(r[0],r[1],r[2],r[3],r[4],r[5],r[6],'Active'));

    const staffDetails = {
      '9901045123':['Equine internal medicine','2027-01-08','Present'],
      '9882034890':['Sports medicine and nutrition','2027-01-12','Present'],
      '9921087654':['Jumping and flatwork','2027-01-18','Present'],
      '9952065432':['Dressage and young horse training','2027-01-20','On Leave'],
      '9981098765':['Daily grooming and stable care','2027-01-10','Present'],
      '9992011223':['Night barn care and equipment','2027-01-25','Present']
    };
    const staffUpdate = db.prepare('UPDATE staff SET specialization=?, next_leave=?, attendance_status=? WHERE staff_id=?');
    Object.entries(staffDetails).forEach(([staffId,details]) => staffUpdate.run(details[0],details[1],details[2],staffId));

    const member = db.prepare('INSERT INTO member (member_code,name,gender,phone,join_date,membership_type,status,notes) VALUES (?,?,?,?,?,?,?,?)');
    const mem = {};
    [
      ['MEM-101','Kareem Al-Rawashdeh','Male','+962791112233','2024-01-15','Premium'],
      ['MEM-102','Salma Al-Qaisi','Female','+962782223344','2024-04-10','Premium'],
      ['MEM-103','Yousef Al-Hazaimeh','Male','+962773334455','2025-02-20','Basic'],
      ['MEM-104','Dana Al-Mousa','Female','+962794445566','2025-08-05','Basic'],
      ['MEM-105','Hamza Al-Maaytah','Male','+962785556677','2026-01-12','VIP Owner']
    ].forEach(([code,name,gender,phone,joinDate,type]) => {
      mem[code] = member.run(code,name,gender,phone,joinDate,type === 'VIP Owner' ? 'Premium' : type,'Active',type === 'VIP Owner' ? 'VIP Owner membership' : null).lastInsertRowid;
    });

    const stall = db.prepare('INSERT INTO stall (stall_id,status,size,location_id) VALUES (?,?,?,?)');
    [
      ['A-01','Occupied','Large','LOC-01'],['A-02','Occupied','Large','LOC-01'],['A-03','Occupied','Standard','LOC-01'],['A-04','Occupied','Large','LOC-01'],
      ['B-01','Occupied','Large','LOC-02'],['B-02','Occupied','Standard','LOC-02'],['B-03','Occupied','Standard','LOC-02'],['B-04','Occupied','Standard','LOC-02'],
      ['C-01','Occupied','Large','LOC-03'],['C-02','Occupied','Large','LOC-03'],['C-03','Available','Large','LOC-03'],['A-05','Maintenance','Standard','LOC-01']
    ].forEach(([id,status,size,code]) => stall.run(id,status,size,loc[code]));

    const horse = db.prepare('INSERT INTO horse (horse_code,name,birth_date,breed,gender,owner_member_id,assigned_trainer_staff_id,assigned_veterinarian_staff_id,stall_id,status,image_url,description) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
    const horses = {};
    [
      ['H-001','Al-Adham','2019-04-12','Arabian','Male','MEM-101','9921087654','9901045123','A-01'],
      ['H-002','Royal Windsor','2018-06-25','Thoroughbred','Male','MEM-101','9921087654','9901045123','A-02'],
      ['H-003','Dakota Belle','2020-02-14','Quarter Horse','Female','MEM-103','9952065432','9882034890','A-03'],
      ['H-004','El Matador','2017-11-03','Andalusian','Male','MEM-101','9921087654','9901045123','A-04'],
      ['H-005','Van Gogh','2019-08-19','Friesian','Male','MEM-105','9952065432','9882034890','B-01'],
      ['H-006','Altai Star','2021-01-30','Akhal-Teke','Female','MEM-102','9952065432','9882034890','B-02'],
      ['H-007','Cheyenne','2018-09-10','Appaloosa','Female','MEM-104','9952065432','9901045123','B-03'],
      ['H-008','Boston Ranger','2016-05-22','Morgan','Male','MEM-102','9921087654','9882034890','B-04'],
      ['H-009','Highland Wallace','2017-07-07','Clydesdale','Male','MEM-104','9921087654','9901045123','C-01'],
      ['H-010','King Arthur','2018-12-15','Shire','Male','MEM-105','9952065432','9882034890','C-02']
    ].forEach(([code,name,birth,breed,gender,memberCode,trainer,vet,stallId]) => {
      const horseImages = {
        'H-001':'https://commons.wikimedia.org/wiki/Special:FilePath/Arabian_horse.jpg',
        'H-002':'https://commons.wikimedia.org/wiki/Special:FilePath/Thoroughbred_horse.jpg',
        'H-003':'https://commons.wikimedia.org/wiki/Special:FilePath/American_Quarter_Horse.jpg',
        'H-004':'https://commons.wikimedia.org/wiki/Special:FilePath/Andalusian_horse_mare.jpg',
        'H-005':'https://upload.wikimedia.org/wikipedia/commons/f/f6/Friesian_Stallion.jpg',
        'H-006':'https://upload.wikimedia.org/wikipedia/commons/8/83/Dagat-Geli.jpg',
        'H-007':'https://upload.wikimedia.org/wikipedia/commons/f/f9/Appyfoal.jpg',
        'H-008':'https://commons.wikimedia.org/wiki/Special:FilePath/Morgan_horse.jpg',
        'H-009':'https://commons.wikimedia.org/wiki/Special:FilePath/Clydesdale_horse.jpg',
        'H-010':'https://upload.wikimedia.org/wikipedia/commons/7/73/Shire.jpg'
      };
      horses[code] = horse.run(code,name,birth,breed,gender,mem[memberCode],trainer,vet,stallId,'Active',horseImages[code],`${breed} registered at Inan Equestrian Club.`).lastInsertRowid;
    });
    const horseDetails = {
      'H-001':['Bay','Jordanian Arabian','Regional endurance champion 2025','Excellent','Race Ready'],
      'H-002':['Chestnut','British Thoroughbred','3rd place, Spring Show 2026','Excellent','Race Ready'],
      'H-003':['Palomino','American Quarter Horse','Western trail qualifier','Good','Training'],
      'H-004':['Grey','Spanish Andalusian','Dressage high-point finalist','Excellent','Training'],
      'H-005':['Black','Dutch Friesian','National beauty and harness finalist','Excellent','Training'],
      'H-006':['Golden dun','Turkmen Akhal-Teke','Endurance stage winner 2025','Good','Race Ready'],
      'H-007':['Bay leopard','American Appaloosa','Regional trail champion','Excellent','Resting'],
      'H-008':['Dark bay','American Morgan','Carriage and versatility title','Good','Training'],
      'H-009':['Bay with white blaze','Scottish Clydesdale','Heavy horse parade award','Excellent','Resting'],
      'H-010':['Grey','English Shire','County draft work champion','Good','Resting']
    };
    const horseUpdate = db.prepare('UPDATE horse SET coat_color=?, nationality=?, achievements=?, health_status=?, race_readiness=? WHERE horse_code=?');
    Object.entries(horseDetails).forEach(([code,details]) => horseUpdate.run(details[0],details[1],details[2],details[3],details[4],code));
    const horsePhotos = {
      'H-001':'/img/pdf-49.jpg','H-002':'/img/pdf-73.jpg','H-003':'/img/pdf-52.jpg',
      'H-004':'/img/pdf-55.jpg','H-005':'/img/pdf-61.jpg','H-006':'/img/pdf-64.jpg',
      'H-007':'/img/pdf-67.jpg','H-008':'/img/pdf-70.jpg','H-009':'/img/pdf-58.jpg','H-010':'/img/pdf-52.jpg'
    };
    Object.entries(horsePhotos).forEach(([code,fileUrl]) => {
      db.prepare('INSERT INTO horse_photo (horse_id,file_url,caption,is_primary,created_at) VALUES (?,?,?,?,?)')
        .run(horses[code],fileUrl,`${code} stable portrait`,1,stamp);
    });

    const event = db.prepare('INSERT INTO event (event_code,event_name,event_type,event_date,start_at,end_at,location_id,payment,status,description,registration_deadline,capacity) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
    const events = {};
    [
      ['EVT-01','Inan Autumn Show Jumping Cup','Competition','2027-01-15','2027-01-15T09:00','2027-01-15T17:00','LOC-04',50],
      ['EVT-02','Beginner Equestrian Fundamentals','Training','2027-01-22','2027-01-22T09:00','2027-01-22T12:00','LOC-04',25],
      ['EVT-03','Equine First Aid & Nutrition Workshop','Workshop','2027-02-05','2027-02-05T10:00','2027-02-05T14:00','LOC-01',15],
      ['EVT-04','Inan Arabian Sprint Cup','Race','2027-03-05','2027-03-05T15:00','2027-03-05T17:00','LOC-04',35],
      ['EVT-05','Inan Endurance Cup','Race','2027-04-18','2027-04-18T08:30','2027-04-18T13:00','LOC-04',45]
    ].forEach(([code,name,type,date,start,end,locationCode,payment]) => {
      events[code] = event.run(code,name,type,date,start,end,loc[locationCode],payment,'Scheduled',`${name} hosted by Inan Equestrian Club.`,`${date}T23:59`,50).lastInsertRowid;
    });

    const inventory = db.prepare('INSERT INTO inventory (item_code,item_name,category,quantity_in_stock,reorder_level,unit,notes) VALUES (?,?,?,?,?,?,?)');
    const inventoryRows = [
      ['INV-001','Premium Alfalfa Hay Bales','Feed',120,30,'bale','Premium forage for stable feeding.'],
      ['INV-002','Performance Oat & Grain Mix','Feed',45,15,'bag','High-energy daily ration.'],
      ['INV-003','English Leather Jumping Saddle','Equipment',14,4,'piece','Jumping and training saddles.'],
      ['INV-004','Arabian Show Bridle & Reins','Equipment',18,5,'set','Show bridle and rein sets.'],
      ['INV-005','Equine Antiseptic & Wound Spray','Medical',8,10,'bottle','Low stock: immediate restock required.'],
      ['INV-006','Hoof Care & Grooming Kit','Cleaning',22,6,'kit','Routine hoof and coat care kits.']
    ];
    const items = {};
    inventoryRows.forEach(([code,name,category,quantity,reorder,unit,notes]) => {
      items[code] = inventory.run(code,name,category,quantity,reorder,unit,notes).lastInsertRowid;
      db.prepare('INSERT INTO inventory_transaction (item_id,transaction_type,quantity,reference,created_at) VALUES (?,?,?,?,?)').run(items[code],'IN',quantity,'Complete initial stock',stamp);
    });

    const booking = db.prepare('INSERT INTO booking (booking_code,booking_type,booking_datetime,duration_min,booking_status,horse_id,member_id,staff_id,location_id,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
    const bookings = {};
    [
      ['BK-101','Veterinary','2026-12-26 10:00:00',45,'Confirmed','H-001','MEM-101','9901045123','LOC-01'],
      ['BK-102','Training','2026-12-26 11:30:00',60,'Confirmed','H-002','MEM-102','9921087654','LOC-04'],
      ['BK-103','Veterinary','2026-12-27 16:00:00',45,'Pending','H-005','MEM-105','9882034890','LOC-02'],
      ['BK-104','Training','2026-12-27 17:30:00',60,'Confirmed','H-003','MEM-103','9952065432','LOC-04'],
      ['BK-105','Grooming','2026-12-28 09:00:00',30,'Completed','H-009','MEM-104','9981098765','LOC-03'],
      ['BK-106','Equipment','2026-12-29 14:00:00',30,'Cancelled','H-004','MEM-101','9992011223','LOC-01']
    ].forEach(([code,type,dateTime,duration,status,horseCode,memberCode,staffId,locationCode]) => {
      bookings[code] = booking.run(code,type,dateTime,duration,status,horses[horseCode],mem[memberCode],staffId,loc[locationCode],`${type} booking for ${horseCode}.`,stamp).lastInsertRowid;
      db.prepare('INSERT INTO booking_history (booking_id,previous_status,new_status,note,changed_at) VALUES (?,?,?,?,?)').run(bookings[code],null,status,`${code} initial booking record`,stamp);
    });

    db.prepare('INSERT INTO horse_medical_record (horse_id,record_type,visit_date,veterinarian_staff_id,diagnosis,treatment,notes,next_due_date,created_at) VALUES (?,?,?,?,?,?,?,?,?)')
      .run(horses['H-001'],'Routine check','2026-12-20','9901045123','Annual wellness review','Vaccination and hoof inspection','Fit for training','2027-06-20',stamp);
    db.prepare('INSERT INTO horse_care_record (horse_id,care_type,performed_at,staff_id,notes,created_at) VALUES (?,?,?,?,?,?)')
      .run(horses['H-009'],'Grooming','2026-12-28T09:00','9981098765','Full grooming and hoof cleaning completed.',stamp);
    db.prepare('INSERT INTO horse_training_record (horse_id,staff_id,training_date,training_type,progress_notes,rating,created_at) VALUES (?,?,?,?,?,?,?)')
      .run(horses['H-002'],'9921087654','2026-12-24','Flatwork','Improved rhythm and balanced turns.',5,stamp);

    db.prepare('INSERT INTO payment (member_id,booking_id,event_id,amount,payment_date,payment_method,payment_status,currency,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .run(mem['MEM-101'],bookings['BK-101'],null,50,'2026-12-24','Card','Paid','JOD','Veterinary booking payment.',stamp);
    db.prepare('INSERT INTO payment (member_id,booking_id,event_id,amount,payment_date,payment_method,payment_status,currency,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .run(mem['MEM-104'],bookings['BK-105'],null,30,'2026-12-28','Cash','Paid','JOD','Grooming booking payment.',stamp);
    db.prepare('INSERT INTO announcement (title,body,published_at,is_published,created_at,updated_at) VALUES (?,?,?,?,?,?)')
      .run('Welcome to Inan Equestrian Club','Inan is ready for horse care, member services, training and events.',stamp,1,stamp,stamp);
  })();
}

seedInitialData();
seedCompleteEquiCareData();

const sampleStaffHighlights = [
  ['9901045123', 'Sample profile highlight: preventive herd-health planning and routine wellness follow-up.'],
  ['9882034890', 'Sample profile highlight: equine sports-medicine and nutrition planning.'],
  ['9921087654', 'Sample profile highlight: show-jumping rider development and flatwork coaching.'],
  ['9952065432', 'Sample profile highlight: dressage foundations and young-horse development.'],
];
const fillStaffHighlight = db.prepare("UPDATE staff SET achievements = ? WHERE staff_id = ? AND (achievements IS NULL OR TRIM(achievements) = '')");
sampleStaffHighlights.forEach(([staffId, achievement]) => fillStaffHighlight.run(achievement, staffId));

function seedHorseRaceSchedules() {
  const horses = db.prepare('SELECT horse_id FROM horse ORDER BY horse_id').all();
  const races = db.prepare(`SELECT event_id, start_at, event_date, end_at FROM event
    WHERE event_type = 'Race' AND status != 'Cancelled' ORDER BY COALESCE(start_at, event_date), event_id`).all();
  if (!horses.length || !races.length) return;
  const insert = db.prepare(`INSERT OR IGNORE INTO race_schedule
    (horse_id, event_id, start_at, duration_min, status) VALUES (?, ?, ?, ?, 'Scheduled')`);
  const slotsByEvent = new Map();
  db.transaction(() => {
    horses.forEach((horse, index) => {
      const race = races[index % races.length];
      const slot = slotsByEvent.get(race.event_id) || 0;
      slotsByEvent.set(race.event_id, slot + 1);
      const start = new Date(String(race.start_at || race.event_date).replace(' ', 'T'));
      const finish = new Date(String(race.end_at || race.event_date).replace(' ', 'T'));
      const raceDuration = Math.max(15, Math.floor((finish.getTime() - start.getTime()) / 60000));
      const slotMinutes = Math.max(1, Math.floor(raceDuration / Math.ceil(horses.length / races.length)));
      start.setMinutes(start.getMinutes() + slot * slotMinutes);
      const raceAt = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')}T${String(start.getHours()).padStart(2, '0')}:${String(start.getMinutes()).padStart(2, '0')}`;
      insert.run(horse.horse_id, race.event_id, raceAt, Math.min(15, raceDuration));
    });
  })();
}
seedHorseRaceSchedules();

function syncStalls() {
  db.prepare(`UPDATE stall SET status = 'Occupied' WHERE status != 'Maintenance' AND stall_id IN (SELECT stall_id FROM horse WHERE stall_id IS NOT NULL)`).run();
  db.prepare(`UPDATE stall SET status = 'Available' WHERE status = 'Occupied' AND stall_id NOT IN (SELECT stall_id FROM horse WHERE stall_id IS NOT NULL)`).run();
}
syncStalls();

function parseCookies(header) {
  return String(header || '').split(';').reduce((cookies, part) => {
    const index = part.indexOf('=');
    if (index < 0) return cookies;
    cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
    return cookies;
  }, {});
}

function sessionUser(req) {
  const token = parseCookies(req.headers.cookie).equicare_session;
  if (!token) return null;
  const session = db.prepare(`SELECT s.session_id, s.expires_at, u.* FROM session s JOIN user_account u ON u.user_id = s.user_id WHERE s.session_id = ? AND u.is_active = 1`).get(hash(token));
  if (!session || new Date(session.expires_at) <= new Date()) {
    if (session) db.prepare('DELETE FROM session WHERE session_id = ?').run(session.session_id);
    return null;
  }
  const roles = db.prepare('SELECT r.name FROM role r JOIN user_role ur ON ur.role_id = r.role_id WHERE ur.user_id = ?').all(session.user_id).map((r) => r.name);
  const isAdministrator = session.username === 'admin' && roles.includes('Administrator');
  if (!isAdministrator && !roles.includes('Member')) {
    db.prepare('DELETE FROM session WHERE session_id = ?').run(session.session_id);
    return null;
  }
  db.prepare('UPDATE session SET last_seen_at = ? WHERE session_id = ?').run(now(), session.session_id);
  const permissions = db.prepare('SELECT DISTINCT p.code FROM permission p JOIN role_permission rp ON rp.permission_id = p.permission_id JOIN user_role ur ON ur.role_id = rp.role_id WHERE ur.user_id = ?').all(session.user_id).map((p) => p.code);
  return { user_id: session.user_id, username: session.username, display_name: session.display_name, email: session.email, member_id: session.member_id, roles, permissions };
}

function requireAuth(req, res, next) {
  const user = sessionUser(req);
  if (!user) return res.status(401).json({ error: 'Authentication required' });
  req.user = user;
  next();
}

function requirePermission(permission) {
  return (req, res, next) => {
    if (req.user?.permissions.includes(permission)) return next();
    return res.status(403).json({ error: 'You do not have permission for this operation' });
  };
}

function isMemberUser(user) {
  return user?.roles.includes('Member') && !user.roles.includes('Administrator');
}

function audit(user, action, resource, resourceId, metadata) {
  db.prepare('INSERT INTO audit_log (user_id, action, resource, resource_id, metadata, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(user?.user_id || null, action, resource, resourceId == null ? null : String(resourceId), metadata ? JSON.stringify(metadata) : null, now());
}

function bad(res, error) {
  const message = error instanceof Error ? error.message : String(error);
  const status = /not found/i.test(message) ? 404 : /permission/i.test(message) ? 403 : 400;
  res.status(status).json({ error: message });
}

function normalizeRow(meta, body, keepEmpty = true) {
  const row = {};
  meta.fields.forEach((field) => {
    if (body[field] === undefined) return;
    const value = body[field];
    if (value === '' || value === null) {
      if (keepEmpty) row[field] = null;
      return;
    }
    else if (meta.numbers?.includes(field)) row[field] = Number(value);
    else row[field] = typeof value === 'string' ? value.trim() : value;
  });
  return row;
}

function validate(meta, row) {
  for (const field of meta.required || []) {
    if (row[field] === undefined || row[field] === null || row[field] === '') throw new Error(`${field} is required`);
  }
  for (const [field, choices] of Object.entries(meta.enums || {})) {
    if (row[field] != null && !choices.includes(row[field])) throw new Error(`${field} must be one of: ${choices.join(', ')}`);
  }
  for (const field of meta.numbers || []) {
    if (row[field] != null && (!Number.isFinite(row[field]) || row[field] < 0)) throw new Error(`${field} must be a non-negative number`);
  }
  if (meta === ENT.bookings && row.duration_min != null && (!Number.isInteger(row.duration_min) || row.duration_min <= 0)) throw new Error('duration_min must be a positive whole number');
  if (meta === ENT.inventory && row.quantity_in_stock != null && !Number.isInteger(row.quantity_in_stock)) throw new Error('quantity_in_stock must be a whole number');
  if (meta === ENT.inventory && row.reorder_level != null && !Number.isInteger(row.reorder_level)) throw new Error('reorder_level must be a whole number');
  if (meta === SUPPORT.training && row.rating != null && (!Number.isInteger(row.rating) || row.rating < 1 || row.rating > 5)) throw new Error('rating must be between 1 and 5');
  if (meta === ENT['calendar-entries'] && row.start_at && row.end_at) {
    const start = new Date(row.start_at);
    const end = new Date(row.end_at);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) throw new Error('Calendar times must be valid dates');
    if (end <= start) throw new Error('end_at must be after start_at');
  }
}

function validateHorseImage(row) {
  if (row.image_url == null || row.image_url === '') return;
  const image = String(row.image_url);
  if (image.startsWith('data:')) {
    const match = image.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!match || Buffer.from(match[2], 'base64').length > 2 * 1024 * 1024) {
      throw new Error('Horse images must be PNG, JPEG or WebP files no larger than 2 MB');
    }
    return;
  }
  if (!/^https?:\/\//i.test(image)) throw new Error('Horse image must be an uploaded image or a secure web URL');
}

function checkBookingConflict(row, ignoreId) {
  if (row.booking_status === 'Cancelled') return;
  const resources = ['horse_id', 'staff_id', 'location_id'].filter((field) => row[field] != null && row[field] !== '');
  if (!resources.length) return;
  const start = new Date(row.booking_datetime);
  if (Number.isNaN(start.getTime())) throw new Error('booking_datetime must be a valid date and time');
  const duration = Number(row.duration_min || 60);
  const end = new Date(start.getTime() + duration * 60000);
  const startSql = start.toISOString().replace('T', ' ').slice(0, 19);
  const endSql = end.toISOString().replace('T', ' ').slice(0, 19);
  const clauses = resources.map((field) => `${field} = @${field}`).join(' OR ');
  const params = Object.fromEntries(resources.map((field) => [field, row[field]]));
  params.ignoreId = ignoreId || -1;
  params.startSql = startSql;
  params.endSql = endSql;
  const conflict = db.prepare(`SELECT booking_id FROM booking
    WHERE booking_status != 'Cancelled' AND booking_id != @ignoreId
    AND (${clauses})
    AND datetime(booking_datetime) < datetime(@endSql)
    AND datetime(booking_datetime, '+' || duration_min || ' minutes') > datetime(@startSql)
    LIMIT 1`).get(params);
  if (conflict) throw new Error(`Conflicts with booking #${conflict.booking_id}`);
}

function checkCalendarConflict(row, ignoreId) {
  if (row.status === 'Cancelled') return;
  const start = new Date(row.start_at);
  const end = new Date(row.end_at);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) throw new Error('Calendar times must be valid and end after start');
  const resources = ['horse_id', 'staff_id', 'location_id'].filter((field) => row[field] != null && row[field] !== '');
  if (!resources.length) return;
  const clauses = resources.map((field) => `${field} = @${field}`).join(' OR ');
  const params = Object.fromEntries(resources.map((field) => [field, row[field]]));
  params.ignoreId = ignoreId || -1;
  params.startSql = start.toISOString().replace('T', ' ').slice(0, 19);
  params.endSql = end.toISOString().replace('T', ' ').slice(0, 19);
  const conflict = db.prepare(`SELECT calendar_entry_id FROM calendar_entry
    WHERE status != 'Cancelled' AND calendar_entry_id != @ignoreId
    AND (${clauses}) AND datetime(start_at) < datetime(@endSql) AND datetime(end_at) > datetime(@startSql) LIMIT 1`).get(params);
  if (conflict) throw new Error(`Conflicts with calendar entry #${conflict.calendar_entry_id}`);
}

function ensureStallAvailable(row) {
  if (!row.stall_id) return;
  const stall = db.prepare('SELECT status FROM stall WHERE stall_id = ?').get(row.stall_id);
  if (!stall) throw new Error('Selected stall does not exist');
  if (stall.status === 'Maintenance') throw new Error('Stall is under maintenance');
}

app.use(express.json({ limit: '4mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'Anan', time: now(), previewMode: false, demoData: false }));
app.get('/source/:file', requireAuth, requirePermission('users.manage'), (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/public/stable', (_req, res) => {
  const horses = db.prepare(`SELECT h.horse_id, h.horse_code, h.name, h.birth_date, h.breed, h.gender, h.coat_color,
    h.nationality, h.achievements, h.description, h.health_status, h.race_readiness, h.status,
    COALESCE(p.file_url, h.image_url) AS image_url
    FROM horse h LEFT JOIN horse_photo p ON p.horse_id = h.horse_id AND p.is_primary = 1
    WHERE h.status = 'Active' AND h.archived_at IS NULL ORDER BY h.name`).all();
  const trainers = db.prepare(`SELECT staff_id, name, job_title, specialization, achievements
    FROM staff WHERE status = 'Active' AND archived_at IS NULL AND job_title = 'Trainer' ORDER BY name`).all();
  const locations = db.prepare('SELECT location_id, zone_name, description FROM location ORDER BY zone_name').all();
  const events = db.prepare(`SELECT e.event_id, e.event_name, e.event_type, e.start_at, e.event_date, e.description, l.zone_name
    FROM event e LEFT JOIN location l ON l.location_id = e.location_id
    WHERE e.status = 'Scheduled' AND datetime(COALESCE(e.start_at, e.event_date)) >= datetime('now')
    ORDER BY COALESCE(e.start_at, e.event_date) LIMIT 6`).all();
  res.json({
    generated_at: now(),
    overview: {
      horses: horses.length,
      trainers: trainers.length,
      locations: locations.length,
      availableStalls: db.prepare("SELECT COUNT(*) AS count FROM stall WHERE status = 'Available'").get().count,
    },
    horses,
    trainers,
    locations,
    events,
    announcements: db.prepare(`SELECT title, body, published_at FROM announcement
      WHERE is_published = 1 AND archived_at IS NULL ORDER BY COALESCE(published_at, created_at) DESC LIMIT 4`).all(),
  });
});

function normalizeEmail(value) {
  const email = String(value || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error('Enter a valid email address');
  return email;
}

function normalizeJordanPhone(value) {
  let digits = String(value || '').replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))).replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))).replace(/\D/g, '');
  if (digits.startsWith('00962')) digits = digits.slice(2);
  if (digits.startsWith('07') && digits.length === 10) digits = `962${digits.slice(1)}`;
  else if (digits.startsWith('7') && digits.length === 9) digits = `962${digits}`;
  if (!/^9627\d{8}$/.test(digits)) throw new Error('Use a valid Jordanian mobile number, such as +962 7X XXX XXXX');
  return `+${digits}`;
}

function setSessionCookie(res, user) {
  const raw = id();
  const expiry = new Date(Date.now() + SESSION_DAYS * 86400000).toISOString();
  db.prepare('INSERT INTO session (session_id, user_id, expires_at, created_at, last_seen_at) VALUES (?, ?, ?, ?, ?)')
    .run(hash(raw), user.user_id, expiry, now(), now());
  res.append('Set-Cookie', `equicare_session=${encodeURIComponent(raw)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
  audit(user, 'login', 'auth', user.user_id);
  return sessionUser({ headers: { cookie: `equicare_session=${encodeURIComponent(raw)}` } });
}

function googleOAuthConfig() {
  return {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri: process.env.GOOGLE_REDIRECT_URI,
  };
}

app.get('/api/auth/config', (_req, res) => {
  const config = googleOAuthConfig();
  res.json({ googleEnabled: Boolean(config.clientId && config.clientSecret && config.redirectUri) });
});

app.post('/api/auth/register', (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = req.body.email ? normalizeEmail(req.body.email) : null;
    const phone = req.body.phone ? normalizeJordanPhone(req.body.phone) : null;
    const password = String(req.body.password || '');
    if (name.length < 2 || name.length > 120) throw new Error('Enter your full name');
    if (!email && !phone) throw new Error('Add an email address or Jordanian mobile number');
    if (password.length < 10) throw new Error('Password must contain at least 10 characters');
    if (email && db.prepare('SELECT 1 FROM user_account WHERE email = ? COLLATE NOCASE').get(email)) throw new Error('This email is already registered');
    if (email && db.prepare('SELECT 1 FROM member WHERE email = ? COLLATE NOCASE').get(email)) throw new Error('This email is already registered');
    if (phone && db.prepare('SELECT 1 FROM user_account WHERE phone_number = ?').get(phone)) throw new Error('This phone number is already registered');
    const stamp = now();
    const memberId = db.transaction(() => {
      const member = db.prepare(`INSERT INTO member (name, phone, email, join_date, membership_type, status, notes)
        VALUES (?, ?, ?, ?, 'Basic', 'Active', ?)`).run(name, phone, email, stamp.slice(0, 10), 'Customer portal account');
      const idValue = Number(member.lastInsertRowid);
      db.prepare('UPDATE member SET member_code = ? WHERE member_id = ?').run(`MEM-${String(idValue).padStart(3, '0')}`, idValue);
      const account = db.prepare(`INSERT INTO user_account
        (username, display_name, email, password_hash, is_active, member_id, phone_number, created_at, updated_at)
        VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?)`)
        .run(`member-${idValue}`, name, email, passwordHash(password), idValue, phone, stamp, stamp);
      const memberRoleId = db.prepare("SELECT role_id FROM role WHERE name = 'Member'").get()?.role_id;
      if (!memberRoleId) throw new Error('Member account role is not configured');
      db.prepare('INSERT INTO user_role (user_id, role_id) VALUES (?, ?)').run(account.lastInsertRowid, memberRoleId);
      return idValue;
    })();
    const user = db.prepare('SELECT * FROM user_account WHERE member_id = ?').get(memberId);
    audit(user, 'register', 'member-account', memberId, { methods: [email ? 'email' : null, phone ? 'phone' : null].filter(Boolean) });
    res.status(201).json({ user: setSessionCookie(res, user) });
  } catch (error) { bad(res, error); }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const identifier = String(req.body.identifier || req.body.username || '').trim();
    const password = String(req.body.password || '');
    if (!identifier || !password) return res.status(400).json({ error: 'Email/phone and password are required' });
    let user;
    if (identifier.toLowerCase() === 'admin') {
      user = db.prepare("SELECT * FROM user_account WHERE username = 'admin' AND is_active = 1").get();
    } else {
      const loginValue = identifier.includes('@') ? normalizeEmail(identifier) : normalizeJordanPhone(identifier);
      user = db.prepare(`SELECT * FROM user_account WHERE is_active = 1 AND
        (email = ? COLLATE NOCASE OR phone_number = ?)`).get(identifier.includes('@') ? loginValue : null, identifier.includes('@') ? null : loginValue);
    }
    if (!user || !verifyPassword(password, user.password_hash)) return res.status(401).json({ error: 'Invalid username or password' });
    const roles = db.prepare('SELECT r.name FROM role r JOIN user_role ur ON ur.role_id = r.role_id WHERE ur.user_id = ?').all(user.user_id).map((role) => role.name);
    if ((user.username === 'admin' && !roles.includes('Administrator')) || (user.username !== 'admin' && !roles.includes('Member'))) {
      return res.status(403).json({ error: 'This account cannot sign in to the customer portal' });
    }
    res.json({ user: setSessionCookie(res, user) });
  } catch (error) { bad(res, error); }
});

app.get('/api/auth/google', (req, res) => {
  const config = googleOAuthConfig();
  if (!config.clientId || !config.clientSecret || !config.redirectUri) return res.status(503).send('Google sign-in is not configured on the server.');
  const stateToken = crypto.randomBytes(32).toString('hex');
  const nonce = crypto.randomBytes(32).toString('hex');
  const cookieOptions = `; HttpOnly; SameSite=Lax; Path=/api/auth/google; Max-Age=600${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
  res.append('Set-Cookie', `google_oauth_state=${stateToken}${cookieOptions}`);
  res.append('Set-Cookie', `google_oauth_nonce=${nonce}${cookieOptions}`);
  const authorize = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authorize.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state: stateToken,
    nonce,
    prompt: 'select_account',
  }).toString();
  res.redirect(authorize.toString());
});

app.get('/api/auth/google/callback', async (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const config = googleOAuthConfig();
  const stateToken = String(req.query.state || '');
  const nonce = cookies.google_oauth_nonce;
  const redirect = (url) => {
    const clearCookie = (name) => `${name}=; HttpOnly; SameSite=Lax; Path=/api/auth/google; Max-Age=0${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
    res.append('Set-Cookie', clearCookie('google_oauth_state'));
    res.append('Set-Cookie', clearCookie('google_oauth_nonce'));
    res.redirect(url);
  };
  try {
    if (!config.clientId || !config.clientSecret || !config.redirectUri || !req.query.code ||
      !cookies.google_oauth_state || stateToken !== cookies.google_oauth_state || !nonce) throw new Error('Invalid Google sign-in state');
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(req.query.code),
        client_id: config.clientId,
        client_secret: config.clientSecret,
        redirect_uri: config.redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    if (!tokenResponse.ok) throw new Error('Google token exchange failed');
    const token = await tokenResponse.json();
    if (!token.id_token) throw new Error('Google did not return an ID token');
    const verifyResponse = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token.id_token)}`);
    if (!verifyResponse.ok) throw new Error('Google ID token verification failed');
    const claims = await verifyResponse.json();
    const verified = ['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss) &&
      claims.aud === config.clientId && claims.nonce === nonce && Number(claims.exp) > Math.floor(Date.now() / 1000) &&
      String(claims.email_verified).toLowerCase() === 'true' && claims.sub && claims.email;
    if (!verified) throw new Error('Google identity is not verified for this application');
    const email = normalizeEmail(claims.email);
    let user = db.prepare('SELECT * FROM user_account WHERE google_sub = ?').get(String(claims.sub));
    if (!user) {
      const existing = db.prepare('SELECT * FROM user_account WHERE email = ? COLLATE NOCASE').get(email);
      if (existing) {
        const roles = db.prepare('SELECT r.name FROM role r JOIN user_role ur ON ur.role_id = r.role_id WHERE ur.user_id = ?').all(existing.user_id).map((role) => role.name);
        if (existing.username === 'admin' || !roles.includes('Member')) throw new Error('Use the existing account sign-in for this email');
        db.prepare('UPDATE user_account SET google_sub = ?, updated_at = ? WHERE user_id = ?').run(String(claims.sub), now(), existing.user_id);
        if (existing.member_id) db.prepare('UPDATE member SET email = ? WHERE member_id = ? AND email IS NULL').run(email, existing.member_id);
        user = db.prepare('SELECT * FROM user_account WHERE user_id = ?').get(existing.user_id);
      } else {
        const stamp = now();
        user = db.transaction(() => {
          const member = db.prepare(`INSERT INTO member (name, email, join_date, membership_type, status, notes)
            VALUES (?, ?, ?, 'Basic', 'Active', 'Google sign-in account')`).run(String(claims.name || email).slice(0, 120), email, stamp.slice(0, 10));
          const memberId = Number(member.lastInsertRowid);
          db.prepare('UPDATE member SET member_code = ? WHERE member_id = ?').run(`MEM-${String(memberId).padStart(3, '0')}`, memberId);
          const account = db.prepare(`INSERT INTO user_account
            (username, display_name, email, password_hash, is_active, member_id, google_sub, created_at, updated_at)
            VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?)`)
            .run(`member-${memberId}`, String(claims.name || email).slice(0, 120), email, passwordHash(id()), memberId, String(claims.sub), stamp, stamp);
          const memberRoleId = db.prepare("SELECT role_id FROM role WHERE name = 'Member'").get()?.role_id;
          if (!memberRoleId) throw new Error('Member account role is not configured');
          db.prepare('INSERT INTO user_role (user_id, role_id) VALUES (?, ?)').run(account.lastInsertRowid, memberRoleId);
          return db.prepare('SELECT * FROM user_account WHERE user_id = ?').get(account.lastInsertRowid);
        })();
        audit(user, 'register-google', 'member-account', user.member_id);
      }
    }
    if (!user.is_active) throw new Error('This account is disabled');
    const roles = db.prepare('SELECT r.name FROM role r JOIN user_role ur ON ur.role_id = r.role_id WHERE ur.user_id = ?').all(user.user_id).map((role) => role.name);
    if (!roles.includes('Member')) throw new Error('Google sign-in is available for member accounts only');
    setSessionCookie(res, user);
    redirect('/');
  } catch (error) {
    console.error('Google sign-in failed:', error.message);
    redirect('/?authError=google');
  }
});

app.post('/api/auth/preview', (_req, res) => {
  res.status(404).json({ error: 'Preview mode is disabled' });
});

app.post('/api/auth/logout', (req, res) => {
  const token = parseCookies(req.headers.cookie).equicare_session;
  if (token) db.prepare('DELETE FROM session WHERE session_id = ?').run(hash(token));
  res.setHeader('Set-Cookie', 'equicare_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
  res.json({ ok: true });
});

app.use('/api', (req, res, next) => {
  if (req.path === '/auth/login' || req.path === '/auth/preview' || req.path === '/auth/logout' || req.path === '/health') return next();
  return requireAuth(req, res, next);
});

app.get('/api/auth/me', (req, res) => res.json({ user: req.user }));

app.get('/api/source/:file', requirePermission('users.manage'), (req, res) => {
  const sources = {
    html: { filename: 'public/index.html', path: path.join(__dirname, 'public', 'index.html') },
    css: { filename: 'public/style.css', path: path.join(__dirname, 'public', 'style.css') },
    javascript: { filename: 'public/app.js', path: path.join(__dirname, 'public', 'app.js') },
    node: { filename: 'server.js', path: path.join(__dirname, 'server.js') },
  };
  if (req.params.file === 'sql') {
    const statements = db.prepare(`SELECT name, sql FROM sqlite_master
      WHERE type IN ('table', 'index') AND sql IS NOT NULL AND name NOT LIKE 'sqlite_%'
      ORDER BY CASE type WHEN 'table' THEN 0 ELSE 1 END, name`).all();
    return res.json({ filename: 'Live SQLite schema', source: statements.map((statement) => `${statement.sql};`).join('\n\n') });
  }
  const source = sources[req.params.file];
  if (!source) return res.status(404).json({ error: 'Source file not found' });
  res.json({ filename: source.filename, source: fs.readFileSync(source.path, 'utf8') });
});

app.get('/api/my/bookings/options', requirePermission('member.bookings'), (req, res) => {
  if (!req.user.member_id) return res.status(403).json({ error: 'A member account is required to book a service' });
  const rates = db.prepare('SELECT service_code, fee, billing_period FROM service_rate').all();
  res.json({
    horses: db.prepare(`SELECT horse_id, name, breed, image_url, race_readiness
      FROM horse WHERE status = 'Active' AND health_status NOT IN ('In Treatment') ORDER BY name`).all(),
    trainers: db.prepare(`SELECT staff_id, name, specialization, achievements
      FROM staff WHERE status = 'Active' AND job_title = 'Trainer' ORDER BY name`).all(),
    training_locations: db.prepare(`SELECT location_id, zone_name FROM location
      WHERE location_code = 'LOC-04' ORDER BY zone_name`).all(),
    boarding_locations: db.prepare(`SELECT l.location_id, l.zone_name, COUNT(s.stall_id) AS available_stalls
      FROM location l JOIN stall s ON s.location_id = l.location_id AND s.status = 'Available'
      GROUP BY l.location_id HAVING available_stalls > 0 ORDER BY l.zone_name`).all(),
    venue_locations: db.prepare('SELECT location_id, zone_name, location_code FROM location ORDER BY zone_name').all(),
    rates,
    services: [
      { id: 'club-lesson', label: 'Riding lesson on an Inan horse', booking_type: 'Lesson', requires_horse: true, requires_trainer: true },
      { id: 'individual-training', label: 'Individual training session', booking_type: 'Training', requires_horse: true, requires_trainer: true },
      { id: 'monthly-training', label: 'Monthly training for your horse', booking_type: 'Training', requires_own_horse: true, requires_trainer: true, monthly: true },
      { id: 'monthly-boarding', label: 'Monthly boarding for your horse', booking_type: 'Training', requires_own_horse: true, requires_boarding: true, monthly: true },
      { id: 'youth-academy', label: 'EquiCare Youth Academy (ages 12–18)', booking_type: 'Lesson', requires_academy_student: true, requires_trainer: true },
    ],
  });
});

app.get('/api/my/bookings', requirePermission('member.bookings'), (req, res) => {
  if (!req.user.member_id) return res.status(403).json({ error: 'A member account is required' });
  res.json(db.prepare(`SELECT b.booking_id, b.booking_code, b.booking_type, b.service_plan, b.booking_datetime, b.duration_min,
    b.booking_status, b.monthly_fee, b.booking_fee, (SELECT p.payment_status FROM payment p WHERE p.booking_id = b.booking_id ORDER BY p.payment_id DESC LIMIT 1) AS payment_status,
    b.client_horse_name, b.client_horse_breed, b.rider_name,
    h.name AS club_horse_name, COALESCE(h.name, b.client_horse_name) AS horse_name,
    COALESCE(h.breed, b.client_horse_breed) AS breed, COALESCE(p.file_url, h.image_url) AS horse_image,
    s.name AS staff_name, l.zone_name
    FROM booking b LEFT JOIN horse h ON h.horse_id = b.horse_id
    LEFT JOIN horse_photo p ON p.horse_id = h.horse_id AND p.is_primary = 1
    LEFT JOIN staff s ON s.staff_id = b.staff_id
    LEFT JOIN location l ON l.location_id = b.location_id
    WHERE b.member_id = ? ORDER BY b.booking_datetime DESC`).all(req.user.member_id));
});

app.get('/api/my/bookings/:id/ticket', requirePermission('member.bookings'), (req, res) => {
  const isAdmin = req.user.roles.includes('Administrator');
  const booking = db.prepare(`SELECT b.booking_id, b.booking_code, b.booking_type, b.service_plan, b.booking_datetime,
    b.duration_min, b.booking_status, b.notes, b.monthly_fee, b.booking_fee,
    (SELECT p.payment_status FROM payment p WHERE p.booking_id = b.booking_id ORDER BY p.payment_id DESC LIMIT 1) AS payment_status,
    b.client_horse_name, b.client_horse_breed,
    b.client_horse_gender, b.client_horse_birth_date, b.client_horse_notes, b.rider_name,
    b.rider_birth_date, b.rider_gender, b.guardian_contact, b.created_at,
    m.name AS member_name, m.phone AS member_phone, m.email AS member_email,
    h.horse_id, h.horse_code, COALESCE(h.name, b.client_horse_name) AS horse_name,
    COALESCE(h.breed, b.client_horse_breed) AS breed,
    COALESCE(p.file_url, h.image_url) AS horse_image,
    s.name AS staff_name, l.zone_name, l.address
    FROM booking b JOIN member m ON m.member_id = b.member_id
    LEFT JOIN horse h ON h.horse_id = b.horse_id
    LEFT JOIN horse_photo p ON p.horse_id = h.horse_id AND p.is_primary = 1
    LEFT JOIN staff s ON s.staff_id = b.staff_id
    LEFT JOIN location l ON l.location_id = b.location_id
    WHERE b.booking_id = ? AND (? = 1 OR b.member_id = ?)`)
    .get(req.params.id, isAdmin ? 1 : 0, req.user.member_id || -1);
  if (!booking) return res.status(404).json({ error: 'Booking ticket not found' });
  res.json({ ticket: booking });
});

app.post('/api/my/bookings', requirePermission('member.bookings'), (req, res) => {
  try {
    const memberId = req.user.member_id;
    if (!memberId) throw new Error('A member account is required to book a service');
    const servicePlan = String(req.body.service_plan || '');
    const service = {
      'club-lesson': { label: 'Single session', bookingType: 'Lesson', clubHorse: true, trainer: true, rateCode: 'club-lesson' },
      'individual-training': { label: 'Individual training', bookingType: 'Training', clubHorse: true, trainer: true, rateCode: 'individual-training' },
      'monthly-training': { label: 'Monthly owned-horse training', bookingType: 'Training', ownHorse: true, trainer: true, monthly: true, rateCode: 'monthly-training' },
      'monthly-boarding': { label: 'Monthly horse boarding', bookingType: 'Training', ownHorse: true, boarding: true, monthly: true, rateCode: 'monthly-boarding' },
      'youth-academy': { label: 'EquiCare Youth Academy (12-18)', bookingType: 'Lesson', academy: true, trainer: true, monthly: true, rateCode: 'youth-academy' },
    }[servicePlan];
    if (!service) throw new Error('Choose a supported horse or training service');
    const rate = db.prepare('SELECT fee FROM service_rate WHERE service_code = ?').get(service.rateCode);
    if (!rate) throw new Error('This service is temporarily unavailable. Please contact the club.');
    const serviceFee = Number(rate.fee);
    const bookingType = service.bookingType;
    const horseId = req.body.horse_id ? Number(req.body.horse_id) : null;
    const horse = horseId ? db.prepare(`SELECT h.*, s.location_id FROM horse h
      LEFT JOIN stall s ON s.stall_id = h.stall_id
      WHERE h.horse_id = ? AND h.status = 'Active'`).get(horseId) : null;
    if (service.clubHorse && (!horse || horse.health_status === 'In Treatment')) throw new Error('Choose an available Inan horse');
    if (horseId && !horse) throw new Error('Selected horse is not available');
    const clientHorse = {
      name: String(req.body.client_horse_name || '').trim(),
      breed: String(req.body.client_horse_breed || '').trim(),
      gender: String(req.body.client_horse_gender || '').trim(),
      birthDate: String(req.body.client_horse_birth_date || '').trim(),
      notes: String(req.body.client_horse_notes || '').trim(),
    };
    if (service.ownHorse && (!clientHorse.name || !clientHorse.breed || !clientHorse.gender)) {
      throw new Error('Enter your horse name, breed, and gender');
    }
    if (clientHorse.birthDate) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(clientHorse.birthDate)) throw new Error('Enter a valid horse birth date');
      const birth = new Date(`${clientHorse.birthDate}T00:00:00Z`);
      if (Number.isNaN(birth.getTime()) || birth.toISOString().slice(0, 10) !== clientHorse.birthDate || birth > new Date()) {
        throw new Error('Enter a valid horse birth date');
      }
    }
    if (!service.ownHorse && !service.clubHorse && horseId) throw new Error('This service does not accept a club horse selection');
    const trainerId = String(req.body.staff_id || '').trim();
    const trainer = trainerId ? db.prepare(`SELECT staff_id FROM staff
      WHERE staff_id = ? AND status = 'Active' AND job_title = 'Trainer'`).get(trainerId) : null;
    if (service.trainer && !trainer) throw new Error('Choose an active Inan academy trainer');
    if (trainerId && !trainer) throw new Error('Selected trainer is not available');
    const riderName = String(req.body.rider_name || '').trim();
    const riderBirthDate = String(req.body.rider_birth_date || '').trim();
    const riderGender = String(req.body.rider_gender || '').trim();
    const guardianContact = String(req.body.guardian_contact || '').trim();
    let riderAge = null;
    if (service.academy) {
      if (!riderName || !/^\d{4}-\d{2}-\d{2}$/.test(riderBirthDate)) throw new Error('Enter the academy student name and date of birth');
      const birth = new Date(`${riderBirthDate}T00:00:00Z`);
      if (Number.isNaN(birth.getTime()) || birth.toISOString().slice(0, 10) !== riderBirthDate || birth > new Date()) throw new Error('Enter a valid academy student birth date');
      const today = new Date();
      riderAge = today.getUTCFullYear() - birth.getUTCFullYear();
      const beforeBirthday = today.getUTCMonth() < birth.getUTCMonth()
        || (today.getUTCMonth() === birth.getUTCMonth() && today.getUTCDate() < birth.getUTCDate());
      if (beforeBirthday) riderAge -= 1;
      if (riderAge < 12 || riderAge > 18) throw new Error('EquiCare Youth Academy is open to ages 12 through 18');
      if (riderAge < 18 && !guardianContact) throw new Error('A parent or guardian contact is required for students under 18');
    }
    const start = new Date(String(req.body.booking_datetime || ''));
    if (Number.isNaN(start.getTime()) || start <= new Date() || start > new Date(Date.now() + 180 * 86400000)) {
      throw new Error('Choose a valid date and time within the next six months');
    }
    const duration = 60;
    const staffId = trainer?.staff_id || (horse ? horse.assigned_trainer_staff_id : null);
    if (service.trainer && !staffId) throw new Error('The selected horse does not have an available trainer');
    const requestedLocationId = req.body.location_id ? Number(req.body.location_id) : null;
    const locationId = service.boarding
      ? db.prepare(`SELECT l.location_id FROM location l JOIN stall s ON s.location_id = l.location_id
          WHERE l.location_id = ? AND s.status = 'Available' LIMIT 1`).get(requestedLocationId)?.location_id
      : horse?.location_id || db.prepare("SELECT location_id FROM location WHERE location_code = 'LOC-04'").get()?.location_id || null;
    if (!locationId) throw new Error('No service location is configured');
    const startAt = start.toISOString();
    const bookingCode = `BK-M${memberId}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const booking = {
      booking_code: bookingCode,
      booking_type: bookingType,
      service_plan: service.label,
      booking_datetime: startAt,
      duration_min: duration,
      booking_status: service.monthly || service.academy ? 'Pending' : 'Confirmed',
      horse_id: horse?.horse_id || null,
      client_horse_name: service.ownHorse ? clientHorse.name : null,
      client_horse_breed: service.ownHorse ? clientHorse.breed : null,
      client_horse_gender: service.ownHorse ? clientHorse.gender : null,
      client_horse_birth_date: service.ownHorse ? clientHorse.birthDate || null : null,
      client_horse_notes: service.ownHorse ? clientHorse.notes || null : null,
      rider_name: service.academy ? riderName : null,
      rider_birth_date: service.academy ? riderBirthDate : null,
      rider_gender: service.academy ? riderGender || null : null,
      guardian_contact: service.academy ? guardianContact || null : null,
      member_id: memberId,
      staff_id: staffId,
      location_id: locationId,
      monthly_fee: service.monthly ? serviceFee : null,
      booking_fee: service.monthly ? null : serviceFee,
      notes: service.academy ? 'Academy enrollment request; parent or guardian contact is held for club follow-up.' : null,
    };
    checkBookingConflict(booking);
    const stamp = now();
    const bookingId = db.transaction(() => {
      const result = db.prepare(`INSERT INTO booking
        (booking_code, booking_type, booking_datetime, duration_min, booking_status, horse_id,
         member_id, staff_id, location_id, created_by_user_id, created_at, updated_at, service_plan,
         client_horse_name, client_horse_breed, client_horse_gender, client_horse_birth_date, client_horse_notes,
         rider_name, rider_birth_date, rider_gender, guardian_contact, monthly_fee, booking_fee, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(booking.booking_code, booking.booking_type, booking.booking_datetime, booking.duration_min,
          booking.booking_status, booking.horse_id, booking.member_id, booking.staff_id, booking.location_id,
          req.user.user_id, stamp, stamp, booking.service_plan, booking.client_horse_name, booking.client_horse_breed,
          booking.client_horse_gender, booking.client_horse_birth_date, booking.client_horse_notes, booking.rider_name,
          booking.rider_birth_date, booking.rider_gender, booking.guardian_contact, booking.monthly_fee, booking.booking_fee, booking.notes);
      const idValue = Number(result.lastInsertRowid);
      db.prepare(`INSERT INTO booking_history
        (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at)
        VALUES (?, NULL, ?, ?, ?, ?)`)
        .run(idValue, booking.booking_status, req.user.user_id, `Customer booking ${booking.booking_status.toLowerCase()}`, stamp);
      db.prepare(`INSERT INTO calendar_entry
        (title, entry_type, start_at, end_at, horse_id, staff_id, member_id, location_id, booking_id,
         status, created_by_user_id, created_at)
        VALUES (?, 'Appointment', ?, ?, ?, ?, ?, ?, ?, 'Scheduled', ?, ?)`)
        .run(`${booking.service_plan}${horse ? ` · ${horse.name}` : clientHorse.name ? ` · ${clientHorse.name}` : ''}`, startAt, new Date(start.getTime() + booking.duration_min * 60000).toISOString(),
          booking.horse_id, staffId, memberId, locationId, idValue, req.user.user_id, stamp);
      db.prepare(`INSERT INTO member_activity (member_id, activity_type, description, activity_date, created_at)
        VALUES (?, 'Booking', ?, ?, ?)`).run(memberId, `${bookingType} ${booking.booking_status.toLowerCase()} · ${bookingCode}`, stamp.slice(0, 10), stamp);
      db.prepare(`INSERT INTO payment (member_id, booking_id, amount, payment_date, payment_method, payment_status, currency, notes, created_at)
        VALUES (?, ?, ?, ?, 'Other', 'Pending', 'JOD', ?, ?)`)
        .run(memberId, idValue, serviceFee, stamp, `Pending service fee for booking ${bookingCode}`, stamp);
      return idValue;
    })();
    audit(req.user, 'create', 'member-booking', bookingId, { booking_code: bookingCode, service_plan: booking.service_plan });
    res.status(201).json({ id: bookingId, booking_code: bookingCode, booking_status: booking.booking_status });
  } catch (error) { bad(res, error); }
});

app.post('/api/my/bookings/:id/cancel', requirePermission('member.bookings'), (req, res) => {
  try {
    const booking = db.prepare("SELECT * FROM booking WHERE booking_id = ? AND member_id = ? AND booking_status IN ('Pending','Confirmed')").get(req.params.id, req.user.member_id || -1);
    if (!booking) throw new Error('Active booking not found');
    if (new Date(booking.booking_datetime) <= new Date()) throw new Error('Past bookings cannot be cancelled online');
    const stamp = now();
    db.transaction(() => {
      db.prepare("UPDATE booking SET booking_status = 'Cancelled', updated_at = ? WHERE booking_id = ?").run(stamp, booking.booking_id);
      db.prepare("UPDATE payment SET payment_status = 'Cancelled' WHERE booking_id = ? AND payment_status = 'Pending'").run(booking.booking_id);
      db.prepare("UPDATE calendar_entry SET status = 'Cancelled' WHERE booking_id = ?").run(booking.booking_id);
      db.prepare(`INSERT INTO booking_history (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at)
        VALUES (?, ?, 'Cancelled', ?, 'Cancelled by member', ?)`).run(booking.booking_id, booking.booking_status, req.user.user_id, stamp);
    })();
    audit(req.user, 'cancel', 'member-booking', booking.booking_id);
    res.json({ ok: true });
  } catch (error) { bad(res, error); }
});

function memberEventKind(kind) {
  if (kind === 'race') return "event_type IN ('Race','Competition')";
  if (kind === 'event') return "event_type NOT IN ('Race','Competition')";
  throw new Error('Choose either event or race registration');
}

app.get('/api/my/event-bookings/options', requirePermission('member.bookings'), (req, res) => {
  try {
    if (!req.user.member_id) throw new Error('A member account is required');
    const kind = String(req.query.kind || '');
    const filter = memberEventKind(kind);
    const rateCode = kind === 'race' ? 'race-entry' : 'event-entry';
    const rate = db.prepare('SELECT fee FROM service_rate WHERE service_code = ?').get(rateCode);
    const events = db.prepare(`SELECT e.event_id, e.event_code, e.event_name, e.event_type, e.start_at, e.event_date,
      e.registration_deadline, e.capacity, e.payment, e.status, l.zone_name,
      (SELECT COUNT(*) FROM event_registration r WHERE r.event_id = e.event_id AND r.registration_status = 'Registered') AS registered_count
      FROM event e LEFT JOIN location l ON l.location_id = e.location_id
      WHERE ${filter} AND e.status = 'Scheduled' AND datetime(COALESCE(e.start_at, e.event_date)) > datetime('now')
      ORDER BY COALESCE(e.start_at, e.event_date)`).all()
      .map((event) => ({ ...event, fee: Number(event.payment) > 0 ? Number(event.payment) : Number(rate?.fee || 0) }));
    const horses = db.prepare(`SELECT horse_id, name, breed, image_url, race_readiness, health_status
      FROM horse WHERE owner_member_id = ? AND status = 'Active' AND archived_at IS NULL
        AND health_status NOT IN ('In Treatment')
        ${kind === 'race' ? "AND race_readiness = 'Race Ready'" : ''}
      ORDER BY name`).all(req.user.member_id);
    res.json({ events, horses, generated_at: now() });
  } catch (error) { bad(res, error); }
});

app.get('/api/my/event-bookings', requirePermission('member.bookings'), (req, res) => {
  try {
    if (!req.user.member_id) throw new Error('A member account is required');
    const filter = memberEventKind(String(req.query.kind || ''));
    res.json(db.prepare(`SELECT r.registration_id, r.event_id, r.horse_id, r.rider_name, r.registration_status, r.registered_at,
      e.event_name, e.event_type, COALESCE(e.start_at, e.event_date) AS event_start, l.zone_name, h.name AS horse_name,
      (SELECT p.amount FROM payment p WHERE p.event_id = e.event_id AND p.member_id = r.member_id
        AND p.notes = 'Event registration #' || r.registration_id ORDER BY p.payment_id DESC LIMIT 1) AS fee,
      (SELECT p.payment_status FROM payment p WHERE p.event_id = e.event_id AND p.member_id = r.member_id
        AND p.notes = 'Event registration #' || r.registration_id ORDER BY p.payment_id DESC LIMIT 1) AS payment_status
      FROM event_registration r JOIN event e ON e.event_id = r.event_id
      LEFT JOIN location l ON l.location_id = e.location_id LEFT JOIN horse h ON h.horse_id = r.horse_id
      WHERE r.member_id = ? AND ${filter} ORDER BY COALESCE(e.start_at, e.event_date) DESC`).all(req.user.member_id));
  } catch (error) { bad(res, error); }
});

app.get('/api/my/event-bookings/:id/ticket', requirePermission('member.bookings'), (req, res) => {
  const ticket = db.prepare(`SELECT r.registration_id, r.registration_status, r.registered_at, r.rider_name,
    e.event_name, e.event_type, e.event_code, COALESCE(e.start_at, e.event_date) AS event_start, e.description,
    l.zone_name, l.address, h.name AS horse_name, h.breed, m.name AS member_name,
    (SELECT p.amount FROM payment p WHERE p.event_id = e.event_id AND p.member_id = r.member_id
      AND p.notes = 'Event registration #' || r.registration_id ORDER BY p.payment_id DESC LIMIT 1) AS fee,
    (SELECT p.payment_status FROM payment p WHERE p.event_id = e.event_id AND p.member_id = r.member_id
      AND p.notes = 'Event registration #' || r.registration_id ORDER BY p.payment_id DESC LIMIT 1) AS payment_status
    FROM event_registration r JOIN event e ON e.event_id = r.event_id
    JOIN member m ON m.member_id = r.member_id LEFT JOIN horse h ON h.horse_id = r.horse_id
    LEFT JOIN location l ON l.location_id = e.location_id
    WHERE r.registration_id = ? AND r.member_id = ?`)
    .get(req.params.id, req.user.member_id || -1);
  if (!ticket) return res.status(404).json({ error: 'Event ticket not found' });
  res.json({ ticket });
});

app.post('/api/my/event-bookings', requirePermission('member.bookings'), (req, res) => {
  try {
    const memberId = req.user.member_id;
    if (!memberId) throw new Error('A member account is required');
    const kind = String(req.body.kind || '');
    const filter = memberEventKind(kind);
    const eventId = Number(req.body.event_id);
    const event = db.prepare(`SELECT e.* FROM event e WHERE e.event_id = ? AND ${filter} AND e.status = 'Scheduled'`).get(eventId);
    if (!event) throw new Error('Choose an available event');
    const start = new Date(String(event.start_at || event.event_date).replace(' ', 'T'));
    if (Number.isNaN(start.getTime()) || start <= new Date()) throw new Error('Registration is only available before the event starts');
    if (event.registration_deadline && new Date(String(event.registration_deadline).replace(' ', 'T')) <= new Date()) {
      throw new Error('The registration deadline has passed');
    }
    const horseId = req.body.horse_id ? Number(req.body.horse_id) : null;
    const horse = horseId ? db.prepare(`SELECT horse_id, name FROM horse
      WHERE horse_id = ? AND owner_member_id = ? AND status = 'Active' AND health_status NOT IN ('In Treatment')
      ${kind === 'race' ? "AND race_readiness = 'Race Ready'" : ''}`).get(horseId, memberId) : null;
    if (kind === 'race' && !horse) throw new Error('Choose one of your healthy, race-ready horses');
    if (horseId && !horse) throw new Error('You can register only a horse you own');
    const duplicate = db.prepare(`SELECT registration_id FROM event_registration
      WHERE event_id = ? AND member_id = ? AND registration_status IN ('Registered','Waitlisted')
      AND ((horse_id IS NULL AND ? IS NULL) OR horse_id = ?) LIMIT 1`).get(eventId, memberId, horseId, horseId);
    if (duplicate) throw new Error('This horse or rider is already registered for the event');
    if (event.capacity) {
      const count = db.prepare("SELECT COUNT(*) AS count FROM event_registration WHERE event_id = ? AND registration_status = 'Registered'").get(eventId).count;
      if (count >= event.capacity) throw new Error('This event is full');
    }
    const rateCode = kind === 'race' ? 'race-entry' : 'event-entry';
    const rate = db.prepare('SELECT fee FROM service_rate WHERE service_code = ?').get(rateCode);
    const fee = Number(event.payment) > 0 ? Number(event.payment) : Number(rate?.fee || 0);
    const memberName = db.prepare('SELECT name FROM member WHERE member_id = ?').get(memberId)?.name || '';
    const stamp = now();
    const registrationId = db.transaction(() => {
      const cancelled = db.prepare(`SELECT registration_id FROM event_registration
        WHERE event_id = ? AND member_id = ? AND registration_status = 'Cancelled'
        AND ((horse_id IS NULL AND ? IS NULL) OR horse_id = ?) LIMIT 1`).get(eventId, memberId, horseId, horseId);
      let idValue;
      if (cancelled) {
        idValue = Number(cancelled.registration_id);
        db.prepare("UPDATE event_registration SET horse_id = ?, rider_name = ?, registration_status = 'Registered', registered_at = ? WHERE registration_id = ?")
          .run(horseId, horse?.name || memberName, stamp, idValue);
      } else {
        const inserted = db.prepare(`INSERT INTO event_registration
        (event_id, member_id, horse_id, rider_name, registration_status, registered_at)
        VALUES (?, ?, ?, ?, 'Registered', ?)`)
          .run(eventId, memberId, horseId, horse?.name || memberName, stamp);
        idValue = Number(inserted.lastInsertRowid);
      }
      if (fee > 0) {
        db.prepare(`INSERT INTO payment (member_id, event_id, amount, payment_date, payment_method, payment_status, currency, notes, created_at)
          VALUES (?, ?, ?, ?, 'Other', 'Pending', 'JOD', ?, ?)`)
          .run(memberId, eventId, fee, stamp, `Event registration #${idValue}`, stamp);
      }
      return idValue;
    })();
    audit(req.user, 'create', 'event-registration', registrationId, { event_id: eventId, horse_id: horseId, fee });
    res.status(201).json({ id: registrationId, fee, payment_status: fee > 0 ? 'Pending' : null });
  } catch (error) { bad(res, error); }
});

app.post('/api/my/event-bookings/:id/cancel', requirePermission('member.bookings'), (req, res) => {
  try {
    const registration = db.prepare(`SELECT r.*, e.event_date, e.start_at FROM event_registration r
      JOIN event e ON e.event_id = r.event_id WHERE r.registration_id = ? AND r.member_id = ?
      AND r.registration_status IN ('Registered','Waitlisted')`).get(req.params.id, req.user.member_id || -1);
    if (!registration) throw new Error('Active registration not found');
    if (new Date(String(registration.start_at || registration.event_date).replace(' ', 'T')) <= new Date()) {
      throw new Error('Event registrations cannot be cancelled after the event starts');
    }
    db.transaction(() => {
      db.prepare("UPDATE event_registration SET registration_status = 'Cancelled' WHERE registration_id = ?").run(registration.registration_id);
      db.prepare("UPDATE payment SET payment_status = 'Cancelled' WHERE event_id = ? AND member_id = ? AND notes = ? AND payment_status = 'Pending'")
        .run(registration.event_id, registration.member_id, `Event registration #${registration.registration_id}`);
    })();
    audit(req.user, 'cancel', 'event-registration', registration.registration_id);
    res.json({ ok: true });
  } catch (error) { bad(res, error); }
});

app.get('/api/my/venue-bookings', requirePermission('member.bookings'), (req, res) => {
  if (!req.user.member_id) return res.status(403).json({ error: 'A member account is required' });
  res.json(db.prepare(`SELECT b.booking_id, b.booking_code, b.service_plan, b.booking_datetime, b.duration_min,
    b.booking_status, b.booking_fee, l.zone_name, l.address,
    (SELECT p.payment_status FROM payment p WHERE p.booking_id = b.booking_id ORDER BY p.payment_id DESC LIMIT 1) AS payment_status
    FROM booking b LEFT JOIN location l ON l.location_id = b.location_id
    WHERE b.member_id = ? AND b.service_plan IN ('Training venue rental','Race venue rental')
    ORDER BY b.booking_datetime DESC`).all(req.user.member_id));
});

app.post('/api/my/venue-bookings', requirePermission('member.bookings'), (req, res) => {
  try {
    const memberId = req.user.member_id;
    if (!memberId) throw new Error('A member account is required');
    const kind = String(req.body.kind || '');
    const isRace = kind === 'race';
    if (!isRace && kind !== 'training') throw new Error('Choose a supported venue rental');
    const duration = Number(req.body.duration_min);
    if (isRace ? duration !== 1440 : (!Number.isInteger(duration) || duration < 60 || duration > 480 || duration % 60 !== 0)) {
      throw new Error('Choose a valid rental duration');
    }
    const start = new Date(String(req.body.booking_datetime || ''));
    if (Number.isNaN(start.getTime()) || start <= new Date() || start > new Date(Date.now() + 180 * 86400000)) {
      throw new Error('Choose a valid date and time within the next six months');
    }
    const locationId = Number(req.body.location_id);
    const location = db.prepare('SELECT * FROM location WHERE location_id = ?').get(locationId);
    if (!location) throw new Error('Choose an available club venue');
    const rateCode = isRace ? 'race-venue' : 'training-venue';
    const rate = db.prepare('SELECT fee FROM service_rate WHERE service_code = ?').get(rateCode);
    if (!rate) throw new Error('This venue service is temporarily unavailable');
    const units = isRace ? 1 : duration / 60;
    const fee = Number((Number(rate.fee) * units).toFixed(2));
    const startAt = start.toISOString();
    const endAt = new Date(start.getTime() + duration * 60000).toISOString();
    const eventConflict = db.prepare(`SELECT event_id FROM event
      WHERE location_id = ? AND status = 'Scheduled'
        AND datetime(COALESCE(start_at, event_date)) < datetime(?)
        AND datetime(COALESCE(end_at, datetime(COALESCE(start_at, event_date), '+60 minutes'))) > datetime(?)
      LIMIT 1`).get(locationId, endAt, startAt);
    if (eventConflict) throw new Error('The venue overlaps a scheduled club event');
    const code = `BK-M${memberId}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const label = isRace ? 'Race venue rental' : 'Training venue rental';
    const stamp = now();
    const idValue = db.transaction(() => {
      const result = db.prepare(`INSERT INTO booking
        (booking_code, booking_type, booking_datetime, duration_min, booking_status, member_id, location_id,
          created_by_user_id, created_at, updated_at, service_plan, booking_fee, notes)
        VALUES (?, 'Training', ?, ?, 'Pending', ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(code, startAt, duration, memberId, locationId, req.user.user_id, stamp, stamp, label, fee,
          `Venue rental request: ${isRace ? 'race/event' : 'training'}. Awaiting club confirmation.`);
      const bookingId = Number(result.lastInsertRowid);
      checkBookingConflict({ booking_status: 'Pending', booking_datetime: startAt, duration_min: duration, location_id: locationId }, bookingId);
      db.prepare(`INSERT INTO booking_history (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at)
        VALUES (?, NULL, 'Pending', ?, 'Venue rental request', ?)`).run(bookingId, req.user.user_id, stamp);
      db.prepare(`INSERT INTO calendar_entry (title, entry_type, start_at, end_at, member_id, location_id, booking_id,
        status, created_by_user_id, created_at) VALUES (?, 'Appointment', ?, ?, ?, ?, ?, 'Scheduled', ?, ?)`)
        .run(label, startAt, endAt, memberId, locationId, bookingId, req.user.user_id, stamp);
      db.prepare(`INSERT INTO payment (member_id, booking_id, amount, payment_date, payment_method, payment_status, currency, notes, created_at)
        VALUES (?, ?, ?, ?, 'Other', 'Pending', 'JOD', ?, ?)`)
        .run(memberId, bookingId, fee, stamp, `Pending venue rental fee for booking ${code}`, stamp);
      return bookingId;
    })();
    audit(req.user, 'create', 'venue-rental', idValue, { location_id: locationId, fee, duration });
    res.status(201).json({ id: idValue, booking_code: code, fee, payment_status: 'Pending' });
  } catch (error) { bad(res, error); }
});

app.get('/api/search', requirePermission('dashboard.view'), (req, res) => {
  const q = String(req.query.q || '').trim();
  if (q.length < 2) return res.json({ query: q, results: [] });
  const like = `%${q}%`;
  const results = [
    ...db.prepare("SELECT horse_id AS id, name AS title, breed AS subtitle, 'horse' AS kind, '/horses/' || horse_id AS url FROM horse WHERE name LIKE ? OR breed LIKE ? LIMIT 8").all(like, like),
    ...(!isMemberUser(req.user) ? db.prepare("SELECT member_id AS id, name AS title, phone AS subtitle, 'member' AS kind, '/members/' || member_id AS url FROM member WHERE name LIKE ? OR phone LIKE ? LIMIT 8").all(like, like) : []),
    ...db.prepare("SELECT event_id AS id, event_name AS title, event_type AS subtitle, 'event' AS kind, '/events/' || event_id AS url FROM event WHERE event_name LIKE ? OR event_type LIKE ? LIMIT 8").all(like, like),
    ...(req.user.permissions.includes('inventory.read')
      ? db.prepare("SELECT item_id AS id, item_name AS title, category AS subtitle, 'inventory' AS kind, '/inventory' AS url FROM inventory WHERE item_name LIKE ? OR category LIKE ? LIMIT 8").all(like, like)
      : []),
    ...db.prepare("SELECT location_id AS id, zone_name AS title, address AS subtitle, 'location' AS kind, '/locations/' || location_id AS url FROM location WHERE zone_name LIKE ? OR address LIKE ? LIMIT 8").all(like, like),
  ];
  res.json({ query: q, results });
});

app.post('/api/auth/password-reset/request', (req, res) => {
  const username = String(req.body.username || '').trim();
  const user = username ? db.prepare('SELECT user_id FROM user_account WHERE username = ? AND is_active = 1').get(username) : null;
  if (user) {
    const raw = id();
    db.prepare('INSERT INTO password_reset (user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?)')
      .run(user.user_id, hash(raw), new Date(Date.now() + 30 * 60000).toISOString(), now());
  }
  res.json({ ok: true, message: 'If the account exists, a reset request has been recorded.' });
});

app.get('/api/members/:id/profile', requirePermission('members.read'), (req, res) => {
  const member = db.prepare('SELECT * FROM member WHERE member_id = ?').get(req.params.id);
  if (!member) return res.status(404).json({ error: 'Member not found' });
  res.json({
    member,
    bookings: db.prepare(`SELECT b.*, h.name AS horse_name, s.name AS staff_name, l.zone_name FROM booking b LEFT JOIN horse h ON h.horse_id = b.horse_id LEFT JOIN staff s ON s.staff_id = b.staff_id LEFT JOIN location l ON l.location_id = b.location_id WHERE b.member_id = ? ORDER BY b.booking_datetime DESC`).all(req.params.id),
    payments: db.prepare('SELECT * FROM payment WHERE member_id = ? ORDER BY payment_date DESC').all(req.params.id),
    activities: db.prepare('SELECT * FROM member_activity WHERE member_id = ? ORDER BY activity_date DESC').all(req.params.id),
    registrations: db.prepare(`SELECT r.*, e.event_name, e.event_date, h.name AS horse_name FROM event_registration r JOIN event e ON e.event_id = r.event_id LEFT JOIN horse h ON h.horse_id = r.horse_id WHERE r.member_id = ? ORDER BY e.event_date DESC`).all(req.params.id),
  });
});

app.get('/api/staff/:id/profile', requirePermission('staff.read'), (req, res) => {
  const staff = db.prepare('SELECT * FROM staff WHERE staff_id = ?').get(req.params.id);
  if (!staff) return res.status(404).json({ error: 'Staff member not found' });
  const memberOnly = isMemberUser(req.user);
  if (!req.user.permissions.includes('staff.salary.read')) staff.salary = null;
  if (memberOnly) staff.phone = null;
  res.json({ staff, bookings: db.prepare(`SELECT b.*, h.name AS horse_name, l.zone_name FROM booking b LEFT JOIN horse h ON h.horse_id = b.horse_id LEFT JOIN location l ON l.location_id = b.location_id WHERE b.staff_id = ? AND (? = 0 OR b.member_id = ?) ORDER BY b.booking_datetime DESC`).all(req.params.id, memberOnly ? 1 : 0, req.user.member_id || -1) });
});

app.get('/api/races', requirePermission('events.read'), (req, res) => {
  seedHorseRaceSchedules();
  const fallbackEntryFee = Number(db.prepare("SELECT fee FROM service_rate WHERE service_code = 'race-entry'").get()?.fee || 0);
  const races = db.prepare(`SELECT e.*, l.zone_name, l.address
    FROM event e LEFT JOIN location l ON l.location_id = e.location_id
    WHERE e.event_type IN ('Race','Competition') AND e.status <> 'Cancelled'
    ORDER BY COALESCE(e.start_at, e.event_date) ASC`).all();
  const participants = db.prepare(`SELECT r.event_id, r.registration_status, r.rider_name,
    m.name AS member_name, h.horse_id, h.name AS horse_name
    FROM event_registration r
    LEFT JOIN member m ON m.member_id = r.member_id
    LEFT JOIN horse h ON h.horse_id = r.horse_id`).all();
  const horseSchedules = db.prepare(`SELECT rs.race_schedule_id, rs.start_at AS race_at, rs.duration_min, rs.status,
    h.horse_id, h.horse_code, h.name AS horse_name, h.breed, COALESCE(p.file_url, h.image_url) AS image_url, h.race_readiness,
    e.event_id, e.event_code, e.event_name, e.start_at AS event_start, e.end_at AS event_end,
    l.zone_name
    FROM race_schedule rs
    JOIN horse h ON h.horse_id = rs.horse_id
    LEFT JOIN horse_photo p ON p.horse_id = h.horse_id AND p.is_primary = 1
    JOIN event e ON e.event_id = rs.event_id
    LEFT JOIN location l ON l.location_id = e.location_id
    WHERE rs.status != 'Cancelled'
    ORDER BY rs.start_at, h.name`).all();
  const current = new Date();
  res.json({
    generated_at: current.toISOString(),
    races: races.map((race) => {
      const start = new Date(String(race.start_at || race.event_date).replace(' ', 'T'));
      const end = new Date(String(race.end_at || race.event_date).replace(' ', 'T'));
      let live_status = race.status;
      if (live_status !== 'Cancelled' && current >= end) live_status = 'Completed';
      else if (live_status !== 'Cancelled' && current >= start) live_status = 'Live';
      else if (live_status !== 'Cancelled') live_status = 'Upcoming';
      return {
        ...race,
        entry_fee: Number(race.payment) > 0 ? Number(race.payment) : fallbackEntryFee,
        live_status,
        participants: participants.filter((entry) => entry.event_id === race.event_id).map((entry) => isMemberUser(req.user)
          ? { event_id: entry.event_id, registration_status: entry.registration_status, horse_id: entry.horse_id, horse_name: entry.horse_name }
          : entry),
      };
    }),
    horse_schedules: horseSchedules.map((schedule) => {
      const start = new Date(String(schedule.race_at).replace(' ', 'T'));
      const end = new Date(start.getTime() + schedule.duration_min * 60000);
      let live_status = schedule.status;
      if (live_status !== 'Cancelled' && current >= end) live_status = 'Completed';
      else if (live_status !== 'Cancelled' && current >= start) live_status = 'Live';
      else if (live_status !== 'Cancelled') live_status = 'Upcoming';
      return { ...schedule, live_status };
    }),
  });
});

app.get('/api/events/:id/profile', requirePermission('events.read'), (req, res) => {
  const event = db.prepare('SELECT e.*, l.zone_name, l.address FROM event e LEFT JOIN location l ON l.location_id = e.location_id WHERE e.event_id = ?').get(req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json({
    event,
    participants: isMemberUser(req.user) ? [] : db.prepare(`SELECT r.*, m.name AS member_name, h.name AS horse_name FROM event_registration r LEFT JOIN member m ON m.member_id = r.member_id LEFT JOIN horse h ON h.horse_id = r.horse_id WHERE r.event_id = ? ORDER BY r.registration_id`).all(req.params.id),
    results: isMemberUser(req.user) ? [] : db.prepare(`SELECT c.*, m.name AS member_name, h.name AS horse_name FROM competition_result c LEFT JOIN member m ON m.member_id = c.member_id LEFT JOIN horse h ON h.horse_id = c.horse_id WHERE c.event_id = ? ORDER BY CASE WHEN c.ranking IS NULL THEN 9999 ELSE c.ranking END`).all(req.params.id),
    payments: isMemberUser(req.user) ? [] : db.prepare('SELECT * FROM payment WHERE event_id = ? ORDER BY payment_date DESC').all(req.params.id),
  });
});

app.get('/api/locations/:id/profile', requirePermission('locations.read'), (req, res) => {
  const location = db.prepare('SELECT * FROM location WHERE location_id = ?').get(req.params.id);
  if (!location) return res.status(404).json({ error: 'Location not found' });
  const memberOnly = isMemberUser(req.user);
  res.json({ location, events: db.prepare('SELECT * FROM event WHERE location_id = ? ORDER BY event_date DESC').all(req.params.id), bookings: db.prepare('SELECT * FROM booking WHERE location_id = ? AND (? = 0 OR member_id = ?) ORDER BY booking_datetime DESC').all(req.params.id, memberOnly ? 1 : 0, req.user.member_id || -1), stalls: db.prepare('SELECT * FROM stall WHERE location_id = ? ORDER BY stall_id').all(req.params.id) });
});

app.get('/api/dashboard', requirePermission('dashboard.view'), (req, res) => {
  const count = (sql) => db.prepare(sql).get().count;
  const isAdministrator = req.user.roles.includes('Administrator') || req.user.roles.includes('Super Administrator');
  if (isMemberUser(req.user)) {
    return res.json({
      horses: count("SELECT COUNT(*) AS count FROM horse WHERE status = 'Active' AND archived_at IS NULL"),
      staff: count("SELECT COUNT(*) AS count FROM staff WHERE status = 'Active' AND archived_at IS NULL"),
      stallsAvailable: count("SELECT COUNT(*) AS count FROM stall WHERE status = 'Available'"),
      stallsOccupied: count("SELECT COUNT(*) AS count FROM stall WHERE status = 'Occupied'"),
      upcomingEvents: count("SELECT COUNT(*) AS count FROM event WHERE event_date >= datetime('now') AND status = 'Scheduled'"),
      upcomingCompetitions: count("SELECT COUNT(*) AS count FROM event WHERE event_type IN ('Competition','Race') AND event_date >= datetime('now') AND status = 'Scheduled'"),
      featuredHorses: db.prepare(`SELECT h.horse_id, h.name, h.breed, h.gender, h.status, h.stall_id, h.image_url, p.file_url
        FROM horse h LEFT JOIN horse_photo p ON p.horse_id = h.horse_id AND p.is_primary = 1
        WHERE h.status = 'Active' AND h.archived_at IS NULL ORDER BY h.horse_id DESC LIMIT 6`).all(),
      stallMap: db.prepare(`SELECT s.stall_id, s.status, s.size, h.name AS horse_name FROM stall s LEFT JOIN horse h ON h.stall_id = s.stall_id ORDER BY s.stall_id`).all(),
      announcements: db.prepare("SELECT announcement_id, title, body, published_at FROM announcement WHERE is_published = 1 AND archived_at IS NULL ORDER BY COALESCE(published_at, created_at) DESC LIMIT 4").all(),
      recentActivities: [],
      upcoming: db.prepare(`SELECT 'event' AS kind, event_id AS id, event_name AS title, event_date AS start, event_date AS end
        FROM event WHERE status = 'Scheduled' AND datetime(event_date) >= datetime('now') ORDER BY event_date LIMIT 6`).all(),
    });
  }
  const paymentTotals = db.prepare("SELECT COALESCE(SUM(CASE WHEN payment_status = 'Paid' THEN amount ELSE 0 END), 0) AS paid, COALESCE(SUM(CASE WHEN payment_status = 'Pending' THEN amount ELSE 0 END), 0) AS pending FROM payment").get();
  const dashboard = {
    horses: count('SELECT COUNT(*) AS count FROM horse'),
    members: count('SELECT COUNT(*) AS count FROM member'),
    staff: count('SELECT COUNT(*) AS count FROM staff'),
    stallsAvailable: count("SELECT COUNT(*) AS count FROM stall WHERE status = 'Available'"),
    stallsOccupied: count("SELECT COUNT(*) AS count FROM stall WHERE status = 'Occupied'"),
    upcomingEvents: count("SELECT COUNT(*) AS count FROM event WHERE event_date >= datetime('now') AND status = 'Scheduled'"),
    pendingBookings: count("SELECT COUNT(*) AS count FROM booking WHERE booking_status = 'Pending'"),
    upcomingCompetitions: count("SELECT COUNT(*) AS count FROM event WHERE event_type IN ('Competition','Race') AND event_date >= datetime('now') AND status = 'Scheduled'"),
    paymentTotals,
    lowStock: isAdministrator
      ? db.prepare('SELECT item_id, item_name, quantity_in_stock, reorder_level FROM inventory WHERE quantity_in_stock <= reorder_level ORDER BY quantity_in_stock ASC').all()
      : [],
    featuredHorses: db.prepare(`SELECT h.horse_id, h.name, h.breed, h.gender, h.status, h.stall_id, h.image_url, p.file_url
      FROM horse h LEFT JOIN horse_photo p ON p.horse_id = h.horse_id AND p.is_primary = 1
      WHERE h.status = 'Active' AND h.archived_at IS NULL ORDER BY h.horse_id DESC LIMIT 6`).all(),
    stallMap: db.prepare(`SELECT s.stall_id, s.status, s.size, h.name AS horse_name FROM stall s LEFT JOIN horse h ON h.stall_id = s.stall_id ORDER BY s.stall_id`).all(),
    announcements: db.prepare("SELECT announcement_id, title, body, published_at FROM announcement WHERE is_published = 1 ORDER BY COALESCE(published_at, created_at) DESC LIMIT 4").all(),
    recentActivities: db.prepare(`SELECT action, resource, resource_id, created_at FROM audit_log ORDER BY audit_id DESC LIMIT 8`).all(),
    upcoming: db.prepare(`SELECT 'event' AS kind, event_id AS id, event_name AS title, event_date AS start, event_date AS end FROM event WHERE status != 'Cancelled'
      UNION ALL SELECT 'booking', booking_id, booking_type, booking_datetime, datetime(booking_datetime, '+' || duration_min || ' minutes') FROM booking WHERE booking_status != 'Cancelled'
      UNION ALL SELECT 'calendar', calendar_entry_id, title, start_at, end_at FROM calendar_entry WHERE status != 'Cancelled'
      ORDER BY start LIMIT 6`).all(),
  };
  if (!isAdministrator) delete dashboard.lowStock;
  res.json(dashboard);
});

app.get('/api/calendar', requirePermission('calendar.view'), (req, res) => {
  const start = req.query.start ? String(req.query.start) : '1900-01-01T00:00';
  const end = req.query.end ? String(req.query.end) : '2999-12-31T23:59';
  const memberOnly = isMemberUser(req.user);
  const memberId = req.user.member_id || -1;
  const entries = db.prepare(`
    SELECT 'event' AS kind, event_id AS id, event_name AS title, event_date AS start,
      datetime(event_date, '+60 minutes') AS end, event_type AS type, status, location_id
    FROM event WHERE event_date >= ? AND event_date <= ?
    UNION ALL
    SELECT 'booking', booking_id, booking_type, booking_datetime,
      datetime(booking_datetime, '+' || duration_min || ' minutes'), booking_type, booking_status, location_id
    FROM booking WHERE booking_datetime >= ? AND booking_datetime <= ? AND booking_status != 'Cancelled' AND (? = 0 OR member_id = ?)
    UNION ALL
    SELECT 'calendar', calendar_entry_id, title, start_at, end_at, entry_type, status, location_id
    FROM calendar_entry WHERE start_at >= ? AND start_at <= ? AND status != 'Cancelled' AND (? = 0 OR member_id = ?)
    ORDER BY start`).all(start, end, start, end, memberOnly ? 1 : 0, memberId, start, end, memberOnly ? 1 : 0, memberId);
  res.json({ view: req.query.view || 'month', items: entries });
});

function listEntity(route, res, req) {
  const meta = ENT[route];
  const hasArchive = db.pragma(`table_info(${meta.table})`).some((item) => item.name === 'archived_at');
  const where = hasArchive ? ' WHERE archived_at IS NULL' : '';
  const rows = db.prepare(`SELECT * FROM ${meta.table}${where} ORDER BY ${meta.pk}`).all();
  if (route === 'staff' && !req.user.permissions.includes('staff.salary.read')) rows.forEach((row) => { row.salary = null; });
  if (isMemberUser(req.user) && route === 'staff') rows.forEach((row) => { row.phone = null; });
  if (isMemberUser(req.user) && route === 'horses') rows.forEach((row) => { row.owner_member_id = null; });
  if (route === 'announcements' && !req.user.permissions.includes('announcements.write')) return res.json(rows.filter((row) => row.is_published));
  const query = String(req.query.q || '').trim().toLowerCase();
  if (!query) return res.json(rows);
  return res.json(rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query)));
}

for (const [route, meta] of Object.entries(ENT)) {
  const base = `/api/${route}`;
  app.get(base, requirePermission(`${route}.read`), (req, res) => listEntity(route, res, req));
  app.post(base, requirePermission(`${route}.write`), (req, res) => {
    try {
      const row = normalizeRow(meta, req.body, false);
      if (route === 'service-rates') row.updated_at = now();
      validate(meta, row);
      if (route === 'horses') ensureStallAvailable(row);
      if (route === 'horses') validateHorseImage(row);
      if (route === 'bookings') {
        row.duration_min = row.duration_min || 60;
        row.booking_status = row.booking_status || 'Pending';
        row.created_by_user_id = req.user.user_id;
        row.created_at = now();
        checkBookingConflict(row);
      }
      if (route === 'calendar-entries') {
        row.status = row.status || 'Scheduled';
        row.created_at = now();
        checkCalendarConflict(row);
      }
      if (meta.autoCreatedAt) {
        row.created_at = now();
        if (route === 'payments') row.currency = row.currency || 'JOD';
        if (route === 'announcements') row.updated_at = now();
      }
      const columns = Object.keys(row);
      if (!columns.length) throw new Error('At least one field is required');
      const result = db.prepare(`INSERT INTO ${meta.table} (${columns.join(',')}) VALUES (${columns.map(() => '?').join(',')})`).run(...columns.map((column) => row[column]));
      if (route === 'bookings') db.prepare('INSERT INTO booking_history (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at) VALUES (?, ?, ?, ?, ?, ?)').run(result.lastInsertRowid, null, row.booking_status, req.user.user_id, 'Booking created', now());
      if (route === 'horses' || route === 'stalls') syncStalls();
      audit(req.user, 'create', route, result.lastInsertRowid, row);
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (error) { bad(res, error); }
  });
  app.put(`${base}/:id`, requirePermission(`${route}.write`), (req, res) => {
    try {
      const current = db.prepare(`SELECT * FROM ${meta.table} WHERE ${meta.pk} = ?`).get(req.params.id);
      if (!current) throw new Error('Record not found');
      const changes = normalizeRow(meta, req.body);
      if (route === 'service-rates') changes.updated_at = now();
      const row = { ...current, ...changes };
      validate(meta, row);
      if (route === 'horses') ensureStallAvailable(row);
      if (route === 'horses') validateHorseImage(row);
      if (route === 'bookings') {
        changes.updated_at = now();
        checkBookingConflict(row, req.params.id);
      }
      if (route === 'calendar-entries') checkCalendarConflict(row, req.params.id);
      if (meta.autoCreatedAt && route === 'announcements') changes.updated_at = now();
      const columns = Object.keys(changes);
      if (columns.length) db.prepare(`UPDATE ${meta.table} SET ${columns.map((column) => `${column} = ?`).join(', ')} WHERE ${meta.pk} = ?`).run(...columns.map((column) => changes[column]), req.params.id);
      if (route === 'bookings' && changes.booking_status && changes.booking_status !== current.booking_status) db.prepare('INSERT INTO booking_history (booking_id, previous_status, new_status, changed_by_user_id, note, changed_at) VALUES (?, ?, ?, ?, ?, ?)').run(req.params.id, current.booking_status, changes.booking_status, req.user.user_id, 'Booking status updated', now());
      if (route === 'horses' || route === 'stalls') syncStalls();
      audit(req.user, 'update', route, req.params.id, changes);
      res.json({ ok: true });
    } catch (error) { bad(res, error); }
  });
  app.delete(`${base}/:id`, requirePermission(`${route}.write`), (req, res) => {
    try {
      const archiveable = new Set(['members', 'staff', 'events', 'inventory', 'locations', 'announcements']);
      const hasArchive = db.pragma(`table_info(${meta.table})`).some((item) => item.name === 'archived_at');
      const archiveSet = route === 'announcements' ? 'archived_at = ?, is_published = 0' : route === 'members' || route === 'staff' ? "archived_at = ?, status = 'Archived'" : 'archived_at = ?';
      const result = archiveable.has(route) && hasArchive
        ? db.prepare(`UPDATE ${meta.table} SET ${archiveSet} WHERE ${meta.pk} = ?`).run(now(), req.params.id)
        : db.prepare(`DELETE FROM ${meta.table} WHERE ${meta.pk} = ?`).run(req.params.id);
      if (!result.changes) throw new Error('Record not found');
      if (route === 'horses' || route === 'stalls') syncStalls();
      audit(req.user, archiveable.has(route) && hasArchive ? 'archive' : 'delete', route, req.params.id);
      res.json({ ok: true });
    } catch (error) { bad(res, error); }
  });
}

app.get('/api/inventory/:id/transactions', requirePermission('inventory.read'), (req, res) => {
  const item = db.prepare('SELECT * FROM inventory WHERE item_id = ?').get(req.params.id);
  if (!item) return res.status(404).json({ error: 'Inventory item not found' });
  res.json({ item, transactions: db.prepare(`SELECT t.*, u.display_name AS performed_by FROM inventory_transaction t LEFT JOIN user_account u ON u.user_id = t.performed_by_user_id WHERE t.item_id = ? ORDER BY t.transaction_id DESC`).all(req.params.id) });
});

function getInventoryReorderPlan() {
  const rows = db.prepare(`SELECT i.*,
    COALESCE((SELECT SUM(t.quantity) FROM inventory_transaction t
      WHERE t.item_id = i.item_id AND t.transaction_type = 'OUT'
        AND datetime(t.created_at) >= datetime('now', '-30 days')), 0) AS usage_30d,
    COALESCE((SELECT SUM(r.requested_quantity) FROM inventory_restock r
      WHERE r.item_id = i.item_id AND r.status IN ('Requested', 'Ordered')), 0) AS outstanding_quantity
    FROM inventory i WHERE i.archived_at IS NULL ORDER BY i.item_name`).all();
  return rows.map((item) => {
    const averageDailyUse = Number(item.usage_30d) / 30;
    const targetStock = Math.max(Number(item.reorder_level) * 2, Math.ceil(averageDailyUse * 14));
    const recommendedQuantity = Math.max(0, targetStock - Number(item.quantity_in_stock) - Number(item.outstanding_quantity));
    return {
      ...item,
      average_daily_use: Number(averageDailyUse.toFixed(2)),
      target_stock: targetStock,
      recommended_quantity: recommendedQuantity,
      needs_restock: recommendedQuantity > 0,
    };
  });
}

app.get('/api/inventory/reorder-plan', requirePermission('inventory.restock'), (_req, res) => {
  res.json({
    generated_at: now(),
    items: getInventoryReorderPlan(),
    requests: db.prepare(`SELECT r.*, i.item_name, i.item_code, i.unit, u.display_name AS requested_by
      FROM inventory_restock r JOIN inventory i ON i.item_id = r.item_id
      LEFT JOIN user_account u ON u.user_id = r.requested_by_user_id
      ORDER BY CASE r.status WHEN 'Requested' THEN 0 WHEN 'Ordered' THEN 1 ELSE 2 END, r.created_at DESC`).all(),
  });
});

app.post('/api/inventory/restock-requests', requirePermission('inventory.restock'), (req, res) => {
  try {
    const itemId = Number(req.body.item_id);
    const quantity = Number(req.body.quantity);
    if (!Number.isSafeInteger(itemId) || !Number.isSafeInteger(quantity) || quantity <= 0) throw new Error('Choose an item and enter a positive whole quantity');
    if (!db.prepare('SELECT item_id FROM inventory WHERE item_id = ? AND archived_at IS NULL').get(itemId)) throw new Error('Inventory item not found');
    const result = db.prepare(`INSERT INTO inventory_restock
      (item_id, requested_quantity, source, status, reference, requested_by_user_id, created_at)
      VALUES (?, ?, 'Manual', 'Requested', ?, ?, ?)`)
      .run(itemId, quantity, String(req.body.reference || '').trim() || null, req.user.user_id, now());
    audit(req.user, 'restock-request', 'inventory', itemId, { quantity, source: 'Manual' });
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) { bad(res, error); }
});

app.post('/api/inventory/restock-requests/automatic', requirePermission('inventory.restock'), (req, res) => {
  const suggestions = getInventoryReorderPlan().filter((item) => item.recommended_quantity > 0);
  const insert = db.prepare(`INSERT INTO inventory_restock
    (item_id, requested_quantity, source, status, reference, requested_by_user_id, created_at)
    VALUES (?, ?, 'Automatic', 'Requested', ?, ?, ?)`);
  const stamp = now();
  const created = db.transaction(() => suggestions.map((item) => {
    const result = insert.run(item.item_id, item.recommended_quantity,
      `Automatic demand estimate: 30-day usage, 14-day coverage, and reorder level`,
      req.user.user_id, stamp);
    return Number(result.lastInsertRowid);
  }))();
  if (created.length) audit(req.user, 'automatic-restock', 'inventory', null, { request_count: created.length });
  res.status(201).json({ created: created.length, request_ids: created });
});

app.post('/api/inventory/restock-requests/:id/receive', requirePermission('inventory.restock'), (req, res) => {
  try {
    const stamp = now();
    const request = db.transaction(() => {
      const current = db.prepare("SELECT * FROM inventory_restock WHERE restock_id = ? AND status IN ('Requested', 'Ordered')").get(req.params.id);
      if (!current) throw new Error('Open restock request not found');
      const updated = db.prepare("UPDATE inventory_restock SET status = 'Received', received_at = ? WHERE restock_id = ? AND status IN ('Requested', 'Ordered')")
        .run(stamp, current.restock_id);
      if (!updated.changes) throw new Error('Open restock request not found');
      db.prepare("UPDATE inventory SET quantity_in_stock = quantity_in_stock + ? WHERE item_id = ?")
        .run(current.requested_quantity, current.item_id);
      db.prepare(`INSERT INTO inventory_transaction
        (item_id, transaction_type, quantity, reference, performed_by_user_id, created_at)
        VALUES (?, 'IN', ?, ?, ?, ?)`)
        .run(current.item_id, current.requested_quantity, `Received restock request #${current.restock_id}`, req.user.user_id, stamp);
      return current;
    })();
    audit(req.user, 'receive-restock', 'inventory', request.item_id, { restock_id: request.restock_id, quantity: request.requested_quantity });
    res.json({ ok: true });
  } catch (error) { bad(res, error); }
});

app.post('/api/inventory/:id/transactions', requirePermission('inventory.write'), (req, res) => {
  try {
    const item = db.prepare('SELECT * FROM inventory WHERE item_id = ?').get(req.params.id);
    if (!item) throw new Error('Inventory item not found');
    const type = String(req.body.transaction_type || '').toUpperCase();
    const quantity = Number(req.body.quantity);
    if (!['IN', 'OUT', 'ADJUSTMENT'].includes(type) || !Number.isInteger(quantity) || quantity <= 0) throw new Error('Transaction type and a positive whole quantity are required');
    let newQuantity = item.quantity_in_stock;
    if (type === 'IN') newQuantity += quantity;
    if (type === 'OUT') {
      newQuantity -= quantity;
      if (newQuantity < 0) throw new Error('Stock cannot become negative');
    }
    if (type === 'ADJUSTMENT') newQuantity = quantity;
    db.transaction(() => {
      db.prepare('UPDATE inventory SET quantity_in_stock = ? WHERE item_id = ?').run(newQuantity, req.params.id);
      db.prepare('INSERT INTO inventory_transaction (item_id, transaction_type, quantity, reference, performed_by_user_id, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(req.params.id, type, quantity, req.body.reference || null, req.user.user_id, now());
    })();
    audit(req.user, 'stock-movement', 'inventory', req.params.id, { type, quantity, newQuantity });
    res.status(201).json({ ok: true, quantity_in_stock: newQuantity });
  } catch (error) { bad(res, error); }
});

app.get('/api/events/:eventId/participants', requirePermission('events.read'), (req, res) => {
  res.json(db.prepare(`SELECT r.*, m.name AS member_name, h.name AS horse_name FROM event_registration r LEFT JOIN member m ON m.member_id = r.member_id LEFT JOIN horse h ON h.horse_id = r.horse_id WHERE r.event_id = ? ORDER BY r.registration_id`).all(req.params.eventId));
});
app.post('/api/events/:eventId/participants', requirePermission('competition.manage'), (req, res) => {
  try {
    if (!db.prepare('SELECT event_id FROM event WHERE event_id = ?').get(req.params.eventId)) throw new Error('Event not found');
    if (req.body.member_id && !db.prepare('SELECT member_id FROM member WHERE member_id = ?').get(req.body.member_id)) throw new Error('Member not found');
    if (req.body.horse_id && !db.prepare('SELECT horse_id FROM horse WHERE horse_id = ?').get(req.body.horse_id)) throw new Error('Horse not found');
    const result = db.prepare('INSERT INTO event_registration (event_id, member_id, horse_id, rider_name, registration_status, registered_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(req.params.eventId, req.body.member_id || null, req.body.horse_id || null, req.body.rider_name || null, req.body.registration_status || 'Registered', now());
    audit(req.user, 'create', 'event-participant', result.lastInsertRowid, { event_id: req.params.eventId });
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) { bad(res, error); }
});
app.delete('/api/events/:eventId/participants/:registrationId', requirePermission('competition.manage'), (req, res) => {
  const result = db.prepare('DELETE FROM event_registration WHERE event_id = ? AND registration_id = ?').run(req.params.eventId, req.params.registrationId);
  if (!result.changes) return res.status(404).json({ error: 'Participant registration not found' });
  audit(req.user, 'delete', 'event-participant', req.params.registrationId);
  res.json({ ok: true });
});
app.post('/api/events/:eventId/results', requirePermission('competition.manage'), (req, res) => {
  try {
    const ranking = req.body.ranking === '' || req.body.ranking == null ? null : Number(req.body.ranking);
    const score = req.body.score === '' || req.body.score == null ? null : Number(req.body.score);
    if (ranking != null && (!Number.isInteger(ranking) || ranking < 1)) throw new Error('ranking must be a positive whole number');
    if (score != null && !Number.isFinite(score)) throw new Error('score must be a number');
    const official = Boolean(req.body.is_official);
    const result = db.prepare('INSERT INTO competition_result (event_id, horse_id, member_id, result, ranking, score, is_official, verified_by_user_id, verified_at, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(req.params.eventId, req.body.horse_id || null, req.body.member_id || null, req.body.result || null, ranking, score, official ? 1 : 0, official ? req.user.user_id : null, official ? now() : null, req.body.notes || null, now());
    audit(req.user, 'create', 'competition-result', result.lastInsertRowid, { event_id: req.params.eventId, official });
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) { bad(res, error); }
});

app.get('/api/stalls/:stallId/reservations', requirePermission('stalls.read'), (req, res) => {
  const stall = db.prepare('SELECT * FROM stall WHERE stall_id = ?').get(req.params.stallId);
  if (!stall) return res.status(404).json({ error: 'Stall not found' });
  res.json({ stall, reservations: db.prepare('SELECT r.*, h.name AS horse_name FROM stall_reservation r LEFT JOIN horse h ON h.horse_id = r.horse_id WHERE r.stall_id = ? ORDER BY r.start_at DESC').all(req.params.stallId) });
});
app.post('/api/stalls/:stallId/reservations', requirePermission('stalls.write'), (req, res) => {
  try {
    const stall = db.prepare('SELECT * FROM stall WHERE stall_id = ?').get(req.params.stallId);
    if (!stall) throw new Error('Stall not found');
    const start = new Date(req.body.start_at);
    const end = new Date(req.body.end_at);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) throw new Error('Reservation times must be valid and end after start');
    const conflict = db.prepare(`SELECT reservation_id FROM stall_reservation WHERE stall_id = ? AND reservation_status != 'Cancelled' AND datetime(start_at) < datetime(?) AND datetime(end_at) > datetime(?) LIMIT 1`).get(req.params.stallId, end.toISOString(), start.toISOString());
    if (conflict) throw new Error(`Conflicts with stall reservation #${conflict.reservation_id}`);
    const result = db.prepare('INSERT INTO stall_reservation (stall_id, horse_id, start_at, end_at, reservation_status, created_by_user_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(req.params.stallId, req.body.horse_id || null, req.body.start_at, req.body.end_at, req.body.reservation_status || 'Reserved', req.user.user_id, now());
    audit(req.user, 'create', 'stall-reservation', result.lastInsertRowid, { stall_id: req.params.stallId });
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) { bad(res, error); }
});

app.get('/api/horses/:id/profile', requirePermission('horses.read'), (req, res) => {
  const horse = db.prepare(`SELECT h.*, m.name AS owner_name, s.status AS stall_status, s.size AS stall_size FROM horse h LEFT JOIN member m ON m.member_id = h.owner_member_id LEFT JOIN stall s ON s.stall_id = h.stall_id WHERE h.horse_id = ?`).get(req.params.id);
  if (!horse) return res.status(404).json({ error: 'Horse not found' });
  const memberOnly = isMemberUser(req.user);
  if (memberOnly) {
    horse.owner_name = null;
    horse.owner_member_id = null;
  }
  res.json({
    horse,
    photos: db.prepare('SELECT * FROM horse_photo WHERE horse_id = ? ORDER BY is_primary DESC, photo_id DESC').all(req.params.id),
    medical: req.user.permissions.includes('veterinary.records.read') ? db.prepare('SELECT r.*, s.name AS veterinarian_name FROM horse_medical_record r LEFT JOIN staff s ON s.staff_id = r.veterinarian_staff_id WHERE r.horse_id = ? ORDER BY r.visit_date DESC').all(req.params.id) : [],
    care: db.prepare('SELECT r.*, s.name AS staff_name FROM horse_care_record r LEFT JOIN staff s ON s.staff_id = r.staff_id WHERE r.horse_id = ? ORDER BY r.performed_at DESC').all(req.params.id),
    training: db.prepare('SELECT r.*, s.name AS staff_name FROM horse_training_record r LEFT JOIN staff s ON s.staff_id = r.staff_id WHERE r.horse_id = ? ORDER BY r.training_date DESC').all(req.params.id),
    bookings: db.prepare('SELECT * FROM booking WHERE horse_id = ? AND (? = 0 OR member_id = ?) ORDER BY booking_datetime DESC').all(req.params.id, memberOnly ? 1 : 0, req.user.member_id || -1),
    competitions: db.prepare('SELECT c.*, e.event_name, e.event_date, e.event_type FROM horse_competition c JOIN event e ON e.event_id = c.event_id WHERE c.horse_id = ? ORDER BY e.event_date DESC').all(req.params.id),
    documents: req.user.permissions.includes('documents.read') ? db.prepare('SELECT document_id, title, document_type, file_url, access_scope, created_at FROM document_record WHERE horse_id = ? ORDER BY document_id DESC').all(req.params.id) : [],
  });
});

app.get('/api/horses/:horseId/documents', requirePermission('documents.read'), (req, res) => {
  res.json(db.prepare('SELECT document_id, title, document_type, file_url, access_scope, created_at FROM document_record WHERE horse_id = ? ORDER BY document_id DESC').all(req.params.horseId));
});
app.post('/api/horses/:horseId/documents', requirePermission('documents.write'), (req, res) => {
  try {
    const title = String(req.body.title || '').trim();
    const type = String(req.body.document_type || '').trim();
    const fileUrl = String(req.body.file_url || '').trim();
    if (!title || !type || !fileUrl) throw new Error('Document title, type, and file URL are required');
    if (!/^https?:\/\//i.test(fileUrl) && !fileUrl.startsWith('/')) throw new Error('Document URL must be an http(s) URL or an application path');
    const result = db.prepare('INSERT INTO document_record (horse_id, title, document_type, file_url, access_scope, created_by_user_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(req.params.horseId, title, type, fileUrl, req.body.access_scope || 'Private', req.user.user_id, now());
    audit(req.user, 'create', 'horse.document', result.lastInsertRowid, { horse_id: req.params.horseId });
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) { bad(res, error); }
});
app.delete('/api/horses/:horseId/documents/:documentId', requirePermission('documents.write'), (req, res) => {
  const result = db.prepare('DELETE FROM document_record WHERE horse_id = ? AND document_id = ?').run(req.params.horseId, req.params.documentId);
  if (!result.changes) return res.status(404).json({ error: 'Document not found' });
  audit(req.user, 'delete', 'horse.document', req.params.documentId);
  res.json({ ok: true });
});

for (const [kind, meta] of Object.entries(SUPPORT)) {
  const base = `/api/horses/:horseId/${kind}`;
  app.get(base, requirePermission('horses.read'), (req, res) => res.json(db.prepare(`SELECT * FROM ${meta.table} WHERE horse_id = ? ORDER BY ${meta.pk} DESC`).all(req.params.horseId)));
  app.post(base, requirePermission('horses.history'), (req, res) => {
    try {
      if (!db.prepare('SELECT horse_id FROM horse WHERE horse_id = ?').get(req.params.horseId)) throw new Error('Horse not found');
      const row = normalizeRow(meta, req.body, false);
      validate(meta, row);
      if (kind === 'photos' && row.is_primary) db.prepare('UPDATE horse_photo SET is_primary = 0 WHERE horse_id = ?').run(req.params.horseId);
      const columns = ['horse_id', ...Object.keys(row)];
      const result = db.prepare(`INSERT INTO ${meta.table} (${columns.join(',')}, created_at) VALUES (${columns.map(() => '?').join(',')}, ?)`).run(req.params.horseId, ...Object.keys(row).map((column) => row[column]), now());
      audit(req.user, 'create', `horse.${kind}`, result.lastInsertRowid, row);
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (error) { bad(res, error); }
  });
}

app.get('/api/horses/:horseId/competitions', requirePermission('horses.read'), (req, res) => {
  res.json(db.prepare('SELECT c.*, e.event_name, e.event_date, e.event_type FROM horse_competition c JOIN event e ON e.event_id = c.event_id WHERE c.horse_id = ? ORDER BY e.event_date DESC').all(req.params.horseId));
});
app.post('/api/horses/:horseId/competitions', requirePermission('horses.history'), (req, res) => {
  try {
    if (!db.prepare('SELECT horse_id FROM horse WHERE horse_id = ?').get(req.params.horseId)) throw new Error('Horse not found');
    if (!req.body.event_id) throw new Error('event_id is required');
    if (!db.prepare('SELECT event_id FROM event WHERE event_id = ?').get(req.body.event_id)) throw new Error('Event not found');
    const ranking = req.body.ranking === '' || req.body.ranking == null ? null : Number(req.body.ranking);
    const score = req.body.score === '' || req.body.score == null ? null : Number(req.body.score);
    if (ranking != null && (!Number.isInteger(ranking) || ranking < 1)) throw new Error('ranking must be a positive whole number');
    if (score != null && !Number.isFinite(score)) throw new Error('score must be a number');
    db.prepare('INSERT INTO horse_competition (horse_id, event_id, result, ranking, score) VALUES (?, ?, ?, ?, ?)').run(req.params.horseId, req.body.event_id, req.body.result || null, ranking, score);
    audit(req.user, 'create', 'horse.competitions', req.params.horseId, { event_id: req.body.event_id });
    res.status(201).json({ ok: true });
  } catch (error) { bad(res, error); }
});

app.delete('/api/horses/:horseId/photos/:photoId', requirePermission('horses.history'), (req, res) => {
  const result = db.prepare('DELETE FROM horse_photo WHERE photo_id = ? AND horse_id = ?').run(req.params.photoId, req.params.horseId);
  if (!result.changes) return res.status(404).json({ error: 'Photo not found' });
  audit(req.user, 'delete', 'horse.photos', req.params.photoId);
  res.json({ ok: true });
});

app.get('/api/users', requirePermission('users.manage'), (_req, res) => {
  res.json(db.prepare(`SELECT u.user_id, u.username, u.display_name, u.email, u.is_active, u.staff_id, u.created_at,
    GROUP_CONCAT(r.name, ', ') AS roles FROM user_account u LEFT JOIN user_role ur ON ur.user_id = u.user_id LEFT JOIN role r ON r.role_id = ur.role_id GROUP BY u.user_id ORDER BY u.username`).all());
});
app.get('/api/roles', requirePermission('users.manage'), (_req, res) => res.json(db.prepare('SELECT * FROM role ORDER BY name').all()));
app.get('/api/permissions', requirePermission('users.manage'), (_req, res) => res.json(db.prepare('SELECT * FROM permission ORDER BY code').all()));
app.get('/api/role-permissions', requirePermission('users.manage'), (_req, res) => {
  const roles = db.prepare('SELECT role_id, name, description FROM role ORDER BY name').all();
  const permissions = db.prepare('SELECT permission_id, code, description FROM permission ORDER BY code').all();
  const links = db.prepare('SELECT role_id, permission_id FROM role_permission').all();
  res.json({ roles, permissions, links });
});
app.put('/api/roles/:id/permissions', requirePermission('users.manage'), (req, res) => {
  try {
    const role = db.prepare('SELECT role_id FROM role WHERE role_id = ?').get(req.params.id);
    if (!role) throw new Error('Role not found');
    const requested = Array.isArray(req.body.permissions) ? req.body.permissions.map(Number).filter(Number.isInteger) : [];
    const valid = new Set(db.prepare('SELECT permission_id FROM permission').all().map((row) => row.permission_id));
    if (requested.some((permissionId) => !valid.has(permissionId))) throw new Error('One or more permissions are invalid');
    db.transaction(() => {
      db.prepare('DELETE FROM role_permission WHERE role_id = ?').run(req.params.id);
      const insert = db.prepare('INSERT INTO role_permission (role_id, permission_id) VALUES (?, ?)');
      requested.forEach((permissionId) => insert.run(req.params.id, permissionId));
    })();
    audit(req.user, 'update', 'role-permissions', req.params.id, { permissions: requested });
    res.json({ ok: true });
  } catch (error) { bad(res, error); }
});
app.post('/api/users', requirePermission('users.manage'), (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const displayName = String(req.body.display_name || '').trim();
    const password = String(req.body.password || '');
    if (!username || !displayName || password.length < 10) throw new Error('Username, display name, and a password of at least 10 characters are required');
    const stamp = now();
    const result = db.prepare('INSERT INTO user_account (username, display_name, email, password_hash, is_active, staff_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .run(username, displayName, req.body.email || null, passwordHash(password), req.body.is_active === false ? 0 : 1, req.body.staff_id || null, stamp, stamp);
    const role = db.prepare('SELECT role_id FROM role WHERE name = ?').get(req.body.role || 'Viewer');
    if (role) db.prepare('INSERT INTO user_role (user_id, role_id) VALUES (?, ?)').run(result.lastInsertRowid, role.role_id);
    audit(req.user, 'create', 'users', result.lastInsertRowid, { username, role: req.body.role || 'Viewer' });
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) { bad(res, error); }
});
app.put('/api/users/:id', requirePermission('users.manage'), (req, res) => {
  try {
    const user = db.prepare('SELECT * FROM user_account WHERE user_id = ?').get(req.params.id);
    if (!user) throw new Error('User not found');
    const changes = {};
    ['display_name', 'email', 'staff_id'].forEach((field) => { if (req.body[field] !== undefined) changes[field] = req.body[field] || null; });
    if (req.body.is_active !== undefined) changes.is_active = req.body.is_active ? 1 : 0;
    if (req.body.password) {
      if (String(req.body.password).length < 10) throw new Error('Password must be at least 10 characters');
      changes.password_hash = passwordHash(String(req.body.password));
    }
    const columns = Object.keys(changes);
    if (columns.length) db.prepare(`UPDATE user_account SET ${columns.map((field) => `${field} = ?`).join(', ')}, updated_at = ? WHERE user_id = ?`).run(...columns.map((field) => changes[field]), now(), req.params.id);
    if (req.body.role) {
      const role = db.prepare('SELECT role_id FROM role WHERE name = ?').get(req.body.role);
      if (!role) throw new Error('Role not found');
      db.prepare('DELETE FROM user_role WHERE user_id = ?').run(req.params.id);
      db.prepare('INSERT INTO user_role (user_id, role_id) VALUES (?, ?)').run(req.params.id, role.role_id);
    }
    audit(req.user, 'update', 'users', req.params.id, { ...changes, password_hash: undefined });
    res.json({ ok: true });
  } catch (error) { bad(res, error); }
});

app.get('/api/reports/summary.csv', requirePermission('reports.export'), (_req, res) => {
  const rows = [
    ['Metric', 'Value'],
    ['Horses', db.prepare('SELECT COUNT(*) AS c FROM horse').get().c],
    ['Members', db.prepare('SELECT COUNT(*) AS c FROM member').get().c],
    ['Staff', db.prepare('SELECT COUNT(*) AS c FROM staff').get().c],
    ['Available stalls', db.prepare("SELECT COUNT(*) AS c FROM stall WHERE status = 'Available'").get().c],
    ['Occupied stalls', db.prepare("SELECT COUNT(*) AS c FROM stall WHERE status = 'Occupied'").get().c],
    ['Upcoming events', db.prepare("SELECT COUNT(*) AS c FROM event WHERE status = 'Scheduled'").get().c],
    ['Pending bookings', db.prepare("SELECT COUNT(*) AS c FROM booking WHERE booking_status = 'Pending'").get().c],
  ];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n');
  audit(_req.user, 'export', 'reports', 'summary.csv');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="anan-summary.csv"');
  res.send(`\uFEFF${csv}`);
});

function createPdf(lines) {
  const safeLines = lines.map((line) => String(line).replace(/[^\x20-\x7E]/g, '?').replace(/[()\\]/g, (c) => `\\${c}`));
  const content = ['BT', '/F1 11 Tf', '50 790 Td', ...safeLines.flatMap((line, index) => [index ? '0 -18 Td' : '', `(${line}) Tj`]), 'ET'].filter(Boolean).join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength(content, 'ascii')} >>\nstream\n${content}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => { offsets[index + 1] = Buffer.byteLength(pdf, 'ascii'); pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
  const xref = Buffer.byteLength(pdf, 'ascii');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => String(offset).padStart(10, '0') + ' 00000 n ').join('\n')}\ntrailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, 'ascii');
}

app.get('/api/reports/summary.pdf', requirePermission('reports.export'), (_req, res) => {
  const lines = [
    'Anan Management Summary', `Generated: ${now()}`, '',
    `Horses: ${db.prepare('SELECT COUNT(*) AS c FROM horse').get().c}`,
    `Members: ${db.prepare('SELECT COUNT(*) AS c FROM member').get().c}`,
    `Staff: ${db.prepare('SELECT COUNT(*) AS c FROM staff').get().c}`,
    `Available stalls: ${db.prepare("SELECT COUNT(*) AS c FROM stall WHERE status = 'Available'").get().c}`,
    `Occupied stalls: ${db.prepare("SELECT COUNT(*) AS c FROM stall WHERE status = 'Occupied'").get().c}`,
    `Upcoming events: ${db.prepare("SELECT COUNT(*) AS c FROM event WHERE status = 'Scheduled'").get().c}`,
    `Pending bookings: ${db.prepare("SELECT COUNT(*) AS c FROM booking WHERE booking_status = 'Pending'").get().c}`,
    'Currency: JOD',
  ];
  audit(_req.user, 'export', 'reports', 'summary.pdf');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="anan-summary.pdf"');
  res.send(createPdf(lines));
});

app.get('/api/reports/:report.csv', requirePermission('reports.export'), (req, res) => {
  const builders = {
    horses: () => db.prepare('SELECT horse_id, name, birth_date, breed, gender, status, owner_member_id, stall_id FROM horse ORDER BY name').all(),
    members: () => db.prepare('SELECT member_id, name, gender, phone, join_date, membership_type, status FROM member ORDER BY name').all(),
    staff: () => db.prepare('SELECT staff_id, name, job_title, shift, status FROM staff ORDER BY name').all(),
    occupancy: () => db.prepare('SELECT s.stall_id, s.status, s.size, h.name AS horse_name FROM stall s LEFT JOIN horse h ON h.stall_id = s.stall_id ORDER BY s.stall_id').all(),
    events: () => db.prepare('SELECT event_id, event_name, event_type, event_date, status, payment, location_id FROM event ORDER BY event_date').all(),
    bookings: () => db.prepare('SELECT booking_id, booking_type, booking_datetime, duration_min, booking_status, horse_id, member_id, staff_id, location_id, event_id FROM booking ORDER BY booking_datetime').all(),
    inventory: () => db.prepare('SELECT item_id, item_name, category, quantity_in_stock, reorder_level, unit FROM inventory ORDER BY item_name').all(),
    payments: () => db.prepare('SELECT payment_id, member_id, booking_id, event_id, amount, payment_date, payment_method, payment_status, currency FROM payment ORDER BY payment_date DESC').all(),
  };
  const builder = builders[req.params.report];
  if (!builder) return res.status(404).json({ error: 'Unknown report' });
  const data = builder();
  const headers = data.length ? Object.keys(data[0]) : ['Report', 'Value'];
  const csv = [headers, ...data.map((row) => headers.map((header) => row[header]))].map((row) => row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  audit(req.user, 'export', 'reports', req.params.report);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="anan-${req.params.report}.csv"`);
  res.send(`\uFEFF${csv}`);
});

app.get('/api/reports/:report.pdf', requirePermission('reports.export'), (req, res) => {
  const builders = {
    horses: () => db.prepare('SELECT horse_id, name, birth_date, breed, gender, status FROM horse ORDER BY name').all(),
    members: () => db.prepare('SELECT member_id, name, gender, phone, join_date, membership_type, status FROM member ORDER BY name').all(),
    staff: () => db.prepare('SELECT staff_id, name, job_title, shift, status FROM staff ORDER BY name').all(),
    occupancy: () => db.prepare('SELECT s.stall_id, s.status, s.size, h.name AS horse_name FROM stall s LEFT JOIN horse h ON h.stall_id = s.stall_id ORDER BY s.stall_id').all(),
    events: () => db.prepare('SELECT event_id, event_name, event_type, event_date, status, payment FROM event ORDER BY event_date').all(),
    bookings: () => db.prepare('SELECT booking_id, booking_type, booking_datetime, duration_min, booking_status FROM booking ORDER BY booking_datetime').all(),
    inventory: () => db.prepare('SELECT item_id, item_name, category, quantity_in_stock, reorder_level, unit FROM inventory ORDER BY item_name').all(),
    payments: () => db.prepare('SELECT payment_id, amount, payment_date, payment_method, payment_status, currency FROM payment ORDER BY payment_date DESC').all(),
  };
  const builder = builders[req.params.report];
  if (!builder) return res.status(404).json({ error: 'Unknown report' });
  const data = builder();
  const lines = [`Anan ${req.params.report} report`, `Generated: ${now()}`, `Records: ${data.length}`, 'Currency: JOD', ''];
  data.slice(0, 42).forEach((row) => lines.push(Object.entries(row).map(([key, value]) => `${key}: ${value ?? ''}`).join(' | ')));
  audit(req.user, 'export', 'reports', `${req.params.report}.pdf`);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="anan-${req.params.report}.pdf"`);
  res.send(createPdf(lines));
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found' }));
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.use((error, _req, res, _next) => {
  if (error?.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'A record with the same unique value already exists' });
  if (error?.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') return res.status(400).json({ error: 'A referenced record does not exist' });
  res.status(500).json({ error: 'Unexpected server error' });
});

if (require.main === module) app.listen(PORT, () => console.log(`Anan running on http://localhost:${PORT}`));

module.exports = { app, db, ENT, SUPPORT, checkBookingConflict };
