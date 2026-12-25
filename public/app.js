'use strict';

const T = {
  welcomeEyebrow: ['إدارة الفروسية', 'EQUESTRIAN OPERATIONS'], loginTitle: ['مرحباً بعودتك', 'Welcome back'],
  loginCopy: ['مركز هادئ وواضح لإدارة الإسطبل والنادي.', 'A calm, clear command centre for your stable and club.'],
  introKicker: ['منظومة إنان الرقمية للإسطبل', 'INAN DIGITAL STABLE'], introProject: ['إنان', 'INAN'], brandName: ['إنان', 'INAN'], brandKicker: ['إنان · EquiCare', 'INAN · EQUICARE'],
  introSubtitle: ['إدارة الفروسية، بتنظيم يليق بها.', 'Equestrian operations, beautifully organised.'],
  introCopy: ['مركز متكامل للخيل والأعضاء والعناية والفعاليات وكل لحظة تحافظ على حركة الإسطبل.', 'A focused command centre for horses, people, care, events and every moment that keeps the stable moving.'],
  introLoading: ['نجهز تجربة الإسطبل الخاصة بك', 'Preparing your stable experience'], introFooter: ['نظام إدارة الإسطبل والنادي الفروسي', 'Horse stable & equestrian club management system'],
  username: ['البريد أو الرقم الأردني', 'Email or Jordanian number'], password: ['كلمة المرور', 'Password'], signIn: ['تسجيل الدخول', 'Sign in'],
  quote: ['الإدارة الجيدة تمنح كل حصان الوقت والعناية والاهتمام الذي يستحقه.', 'Good management gives every horse the time, care and attention it deserves.'],
  quoteCaption: ['منظومة عمليات إنان', 'Inan operations suite'], brandSub: ['عمليات الإسطبل', 'Stable operations'], workspace: ['مساحة العمل', 'Workspace'], administration: ['الإدارة', 'Administration'],
  stableOnline: ['الإسطبل متصل', 'Stable online'], stableReady: ['كل الأنظمة جاهزة', 'All systems ready'], dashboard: ['لوحة التحكم', 'Dashboard'], calendar: ['التقويم', 'Calendar'], horses: ['الخيل', 'Horses'], members: ['الأعضاء', 'Members'], staff: ['الموظفون', 'Staff'], stalls: ['الحظائر', 'Stalls'], events: ['الفعاليات', 'Events'], inventory: ['المخزون', 'Inventory'], bookings: ['الحجوزات', 'Bookings'], locations: ['المواقع', 'Locations'], payments: ['المدفوعات', 'Payments'], announcements: ['الإعلانات', 'Announcements'], users: ['المستخدمون', 'Users'], pages: ['الصفحات والتوثيق', 'Pages & documentation'], about: ['عن النادي', 'About the club'], 'my-bookings': ['حجوزات الخيل والتدريب', 'Horse & training bookings'], 'academy-bookings': ['الأكاديمية', 'Academy bookings'], 'event-bookings': ['حجز الفعاليات', 'Event registration'], 'race-bookings': ['التسجيل في السباقات', 'Race entries'], 'stall-bookings': ['إيواء الخيل', 'Horse boarding'], 'venue-bookings': ['استئجار المواقع', 'Venue rental'], game: ['لعبة الخيل', 'Horse game'], 'service-rates': ['أسعار الخدمات', 'Service rates'], restock: ['إعادة التوريد', 'Restock'],
  globalSearch: ['بحث شامل في إنان…', 'Search Inan…'], quickActions: ['اختصارات سريعة', 'Quick actions'], featuredHorses: ['الخيل المميز', 'Featured horses'], stableLayout: ['مخطط الحظائر', 'Stable layout'], recentActivity: ['آخر النشاطات', 'Recent activity'], paymentSummary: ['ملخص المدفوعات', 'Payment summary'], paid: ['مدفوع', 'Paid'], pending: ['قيد الانتظار', 'Pending'], openProfile: ['فتح الملف', 'Open profile'], participants: ['المشاركون', 'Participants'], results: ['النتائج', 'Results'], official: ['رسمي موثق', 'Official verified'], notOfficial: ['غير موثق', 'Not verified'], stockMovement: ['حركة المخزون', 'Stock movement'], addMovement: ['تسجيل حركة', 'Add movement'], quantity: ['الكمية', 'Quantity'], reference: ['المرجع', 'Reference'], transactionType: ['نوع الحركة', 'Transaction type'], eventProfile: ['ملف الفعالية', 'Event profile'], memberProfile: ['ملف العضو', 'Member profile'], staffProfile: ['ملف الموظف', 'Staff profile'], locationProfile: ['ملف الموقع', 'Location profile'], eventDetails: ['تفاصيل الفعالية', 'Event details'], noProfile: ['لا توجد تفاصيل إضافية.', 'No additional details.'], footerText: ['نظام إدارة الإسطبل والنادي الفروسي · د.أ', 'Horse stable & equestrian club management system · JOD'],
  overview: ['نظرة عامة', 'Overview'], add: ['إضافة جديد', 'Add new'], edit: ['تعديل', 'Edit'], delete: ['حذف', 'Delete'], save: ['حفظ', 'Save'], cancel: ['إلغاء', 'Cancel'], close: ['إغلاق', 'Close'], search: ['بحث في السجلات…', 'Search records…'], filter: ['تصفية', 'Filter'], allStatuses: ['كل الحالات', 'All statuses'], actions: ['الإجراءات', 'Actions'], noRecords: ['لا توجد سجلات مطابقة.', 'No matching records.'], loading: ['جارٍ التحميل…', 'Loading…'], saved: ['تم حفظ التغييرات', 'Changes saved'], deleted: ['تم حذف السجل', 'Record deleted'], failed: ['تعذر إكمال العملية', 'Could not complete the operation'], confirmDelete: ['هل تريد حذف هذا السجل؟ لا يمكن التراجع عن هذه العملية.', 'Delete this record? This cannot be undone.'],
  goodMorning: ['صباح الخير', 'Good morning'], goodAfternoon: ['مساء الخير', 'Good afternoon'], stableOverview: ['هذه هي صورة عمليات الإسطبل والنادي اليوم.', 'Here is your stable and club operations overview for today.'], upcoming: ['القادم', 'Upcoming'], lowStock: ['تنبيه مخزون منخفض', 'Low stock alert'], noUpcoming: ['لا توجد عناصر قادمة.', 'No upcoming items.'], viewAll: ['عرض الكل', 'View all'], records: ['سجلات', 'records'], today: ['اليوم', 'Today'], previous: ['السابق', 'Previous'], next: ['التالي', 'Next'], month: ['شهري', 'Month'], week: ['أسبوعي', 'Week'], day: ['يومي', 'Day'], list: ['قائمة', 'List'], createSchedule: ['إضافة إلى التقويم', 'Add to calendar'],
  totalHorses: ['إجمالي الخيل', 'Total horses'], totalMembers: ['الأعضاء النشطون', 'Active members'], totalStaff: ['الموظفون', 'Staff members'], stallsAvailable: ['حظائر متاحة', 'Available stalls'], stallsOccupied: ['حظائر مشغولة', 'Occupied stalls'], upcomingEvents: ['فعاليات قادمة', 'Upcoming events'], upcomingCompetitions: ['مسابقات قادمة', 'Upcoming competitions'], pendingBookings: ['حجوزات معلقة', 'Pending bookings'],
  horseProfile: ['ملف الحصان', 'Horse profile'], details: ['التفاصيل الأساسية', 'Core details'], photographs: ['الصور', 'Photographs'], documents: ['الوثائق المصرح بها', 'Authorized documents'], addDocument: ['إضافة وثيقة', 'Add document'], medical: ['السجلات الطبية', 'Medical records'], care: ['سجل العناية', 'Care history'], training: ['سجل التدريب', 'Training history'], horseBookings: ['حجوزات الحصان', 'Horse bookings'], competitions: ['المشاركة في المنافسات', 'Competition participation'], addPhoto: ['إضافة صورة', 'Add photo'], addRecord: ['إضافة سجل', 'Add record'], backToHorses: ['العودة إلى الخيل', 'Back to horses'], noHistory: ['لا توجد سجلات بعد.', 'No history yet.'],
  f_name: ['الاسم', 'Name'], f_birth_date: ['تاريخ الميلاد', 'Birth date'], f_breed: ['السلالة', 'Breed'], f_gender: ['الجنس', 'Gender'], f_owner_member_id: ['المالك', 'Owner'], f_assigned_trainer_staff_id: ['المدرب المسؤول', 'Assigned trainer'], f_stall_id: ['الحظيرة', 'Stall'], f_status: ['الحالة', 'Status'], f_phone: ['الهاتف', 'Phone'], f_join_date: ['تاريخ الانضمام', 'Join date'], f_membership_type: ['نوع العضوية', 'Membership type'], f_staff_id: ['الرقم الوظيفي', 'Staff ID'], f_job_title: ['المسمى الوظيفي', 'Job title'], f_salary: ['الراتب الشهري', 'Monthly salary'], f_hire_date: ['تاريخ التعيين', 'Hire date'], f_shift: ['الوردية', 'Shift'], f_size: ['الحجم', 'Size'], f_event_name: ['اسم الفعالية', 'Event name'], f_event_type: ['نوع الفعالية', 'Event type'], f_event_date: ['تاريخ ووقت الفعالية', 'Event date & time'], f_location_id: ['الموقع', 'Location'], f_payment: ['الرسوم', 'Fee'], f_item_name: ['اسم الصنف', 'Item name'], f_category: ['الفئة', 'Category'], f_quantity_in_stock: ['الكمية المتوفرة', 'Quantity in stock'], f_reorder_level: ['حد إعادة الطلب', 'Reorder level'], f_booking_type: ['نوع الحجز', 'Booking type'], f_booking_datetime: ['تاريخ ووقت الحجز', 'Booking date & time'], f_duration_min: ['المدة بالدقائق', 'Duration in minutes'], f_booking_status: ['حالة الحجز', 'Booking status'], f_horse_id: ['الحصان', 'Horse'], f_member_id: ['العضو', 'Member'], f_staff_id_ref: ['الموظف', 'Staff'], f_zone_name: ['اسم المنطقة', 'Zone name'], f_address: ['العنوان', 'Address'], f_website: ['الموقع الإلكتروني', 'Website'],
  f_title: ['العنوان', 'Title'], f_entry_type: ['نوع الموعد', 'Entry type'], f_start_at: ['يبدأ في', 'Starts at'], f_end_at: ['ينتهي في', 'Ends at'], f_booking_id: ['الحجز المرتبط', 'Related booking'], f_event_id: ['الفعالية المرتبطة', 'Related event'], f_result: ['النتيجة', 'Result'], f_ranking: ['الترتيب', 'Ranking'], f_score: ['النتيجة الرقمية', 'Score'], f_file_url: ['رابط الصورة', 'Photo URL'], f_caption: ['الوصف', 'Caption'], f_is_primary: ['الصورة الرئيسية', 'Primary photo'], f_record_type: ['نوع السجل', 'Record type'], f_visit_date: ['تاريخ الزيارة', 'Visit date'], f_veterinarian_staff_id: ['الطبيب البيطري', 'Veterinarian'], f_diagnosis: ['التشخيص', 'Diagnosis'], f_treatment: ['العلاج', 'Treatment'], f_notes: ['ملاحظات', 'Notes'], f_next_due_date: ['الموعد القادم', 'Next due date'], f_care_type: ['نوع العناية', 'Care type'], f_performed_at: ['وقت التنفيذ', 'Performed at'], f_training_date: ['تاريخ التدريب', 'Training date'], f_training_type: ['نوع التدريب', 'Training type'], f_progress_notes: ['ملاحظات التقدم', 'Progress notes'], f_rating: ['التقييم من 1 إلى 5', 'Rating 1–5'], f_display_name: ['الاسم الظاهر', 'Display name'], f_email: ['البريد الإلكتروني', 'Email'], f_role: ['الدور', 'Role'], f_is_active: ['نشط', 'Active'], f_new_password: ['كلمة المرور', 'Password'], f_document_type: ['نوع الوثيقة', 'Document type'], f_access_scope: ['نطاق الوصول', 'Access scope'], f_description: ['الوصف', 'Description'], f_start_at: ['يبدأ في', 'Starts at'], f_end_at: ['ينتهي في', 'Ends at'], f_registration_deadline: ['آخر موعد للتسجيل', 'Registration deadline'], f_capacity: ['السعة', 'Capacity'], f_image_url: ['رابط الصورة', 'Image URL'], f_unit: ['الوحدة', 'Unit'], f_amount: ['المبلغ', 'Amount'], f_payment_date: ['تاريخ الدفع', 'Payment date'], f_payment_method: ['طريقة الدفع', 'Payment method'], f_payment_status: ['حالة الدفع', 'Payment status'], f_currency: ['العملة', 'Currency'], f_is_published: ['منشور', 'Published'], f_rider_name: ['اسم الفارس', 'Rider name'], f_registration_status: ['حالة التسجيل', 'Registration status'],
  erdTitle: ['مخطط علاقات الكيانات', 'Entity-Relationship Diagram'], erdCopy: ['عرض بصري للكيانات الأساسية وعلاقاتها بحسب عدد المشاركة وتعددية العلاقات.', 'A visual view of the core entities, relationships, cardinalities and relationship attributes.'], relationshipsTitle: ['جدول العلاقات', 'Relationships Summary'],
  signOut: ['تسجيل الخروج', 'Sign out'], permissionDenied: ['ليس لديك صلاحية لهذا القسم.', 'You do not have permission for this section.'], permissionMatrix: ['مصفوفة الصلاحيات', 'Permission matrix'], savePermissions: ['حفظ الصلاحيات', 'Save permissions'], authTitle: ['دخول آمن', 'Secure access'], authCopy: ['سجّل الدخول بالبريد أو الرقم الأردني أو Google.', 'Sign in with email, Jordanian mobile, or Google.'], accessRequired: ['تعذر الوصول إلى النظام', 'System access is unavailable'], accessCopy: ['شغّل خادم إنان للوصول إلى البيانات المحمية.', 'Start the Anan server to access protected data.'], currency: ['د.أ', 'JOD'], all: ['الكل', 'All'], select: ['اختر…', 'Select…'], optional: ['اختياري', 'Optional'], required: ['مطلوب', 'Required'], bookingGuide: ['دليل الحجوزات', 'Booking guide'], bookingGuideCopy: ['تبدأ العملية باختيار الخدمة ثم تحديد الخيل والفارس والموظف والموقع. يتحقق النظام تلقائياً من الوقت والمدة وتعارض الموارد قبل الحفظ.', 'Choose the service, horse, rider, staff member and location. The system validates duration and resource conflicts before saving.'], bookingStepOne: ['١. اختيار الخدمة', '1. Choose a service'], bookingStepTwo: ['٢. تحديد الموارد', '2. Assign resources'], bookingStepThree: ['٣. التحقق والحفظ', '3. Validate and save'], bookingStepFour: ['٤. المتابعة', '4. Follow up'], trustTitle: ['بيان الموثوقية', 'Reliability statement'], trustCopy: ['يعتمد إنان على صلاحيات واضحة، تحقق من المدخلات، سجل تدقيق، ومنع تلقائي لتداخل المواعيد. كل إجراء إداري قابل للمراجعة من خلال سجل النشاط.', 'Anan uses explicit permissions, validated inputs, audit history and automatic conflict prevention. Administrative actions remain reviewable through the activity log.'], codeProof: ['مقتطفات التنفيذ', 'Implementation excerpts'], architecture: ['البنية التقنية', 'Technical architecture'], databaseReference: ['مرجع البيانات', 'Data reference'], openPage: ['فتح الصفحة', 'Open page'], closePage: ['إغلاق الصفحة', 'Close page'], sourceLabel: ['المصدر', 'Source'], technology: ['التقنية', 'Technology'], purpose: ['الاستخدام', 'Purpose'], bookingRules: ['قواعد الحجز', 'Booking rules'], bookingRulesCopy: ['لا يسمح إنان بحجز حصان أو موظف أو موقع في وقت متداخل. الحجز الملغى لا يحجز المورد، وكل تعديل يسجل في تاريخ الحجز.', 'Anan rejects overlapping use of a horse, staff member or location. Cancelled bookings release resources, and every change is recorded in booking history.'], pagesIntro: ['دليل سريع للواجهات والبيانات وآلية العمل.', 'A concise guide to pages, data and the operating workflow.'], pageLinks: ['روابط الصفحات', 'Page links'], schemaTable: ['الكيانات الأساسية', 'Core entities'], fields: ['الحقول', 'Fields'], security: ['الأمان والصلاحيات', 'Security & permissions'],
};

const NAV = [
  ['dashboard', '⌂'], ['calendar', '◫'], ['horses', '♞'], ['members', '♙'], ['staff', '♜'], ['stalls', '▦'], ['events', '✦'], ['races', '🏁'], ['inventory', '▤'], ['bookings', '◷'], ['locations', '⌖'], ['payments', '◆'], ['restock', '↻'], ['my-bookings', '◷'], ['academy-bookings', '✦'], ['event-bookings', '✧'], ['race-bookings', '🏁'], ['stall-bookings', '▦'], ['venue-bookings', '⌖'], ['game', '♞'], ['about', '✦'],
];
T.races = ['السباقات', 'Races'];
T.f_image_url = ['صورة الحصان', 'Horse photo'];
T.f_booking_fee = ['رسوم الحجز', 'Booking fee'];
T.f_monthly_fee = ['الرسوم الشهرية', 'Monthly fee'];
T.f_service_code = ['رمز الخدمة', 'Service code'];
T.f_service_name = ['اسم الخدمة', 'Service name'];
T.f_fee = ['الرسوم بالدينار', 'Fee in JOD'];
T.f_billing_period = ['فترة الفوترة', 'Billing period'];
T['event-ticket'] = ['تذكرة التسجيل', 'Registration ticket'];
const ADMIN_NAV = [['service-rates', '◆'], ['announcements', '✧'], ['users', '♙'], ['pages', '▣']];

const ENT = {
  locations: { pk: 'location_id', fields: [{ k: 'location_code', req: true }, { k: 'zone_name', req: true }, { k: 'address' }, { k: 'website', type: 'url' }, { k: 'description', type: 'textarea', full: true }, { k: 'map_url', type: 'url' }] },
  members: { pk: 'member_id', fields: [{ k: 'member_code', req: true }, { k: 'name', req: true }, { k: 'gender', opts: ['Male', 'Female'] }, { k: 'phone' }, { k: 'join_date', type: 'date' }, { k: 'membership_type', opts: ['Basic', 'Premium', 'VIP Owner'] }, { k: 'status', opts: ['Active', 'Suspended', 'Archived'] }, { k: 'notes', type: 'textarea', full: true }] },
  staff: { pk: 'staff_id', fields: [{ k: 'staff_id', req: true, createOnly: true }, { k: 'name', req: true }, { k: 'phone' }, { k: 'job_title' }, { k: 'salary', type: 'number', min: 0, step: '0.01' }, { k: 'hire_date', type: 'date' }, { k: 'shift', opts: ['Morning', 'Evening', 'Night'] }, { k: 'status', opts: ['Active', 'Archived'] }, { k: 'specialization' }, { k: 'achievements', type: 'textarea', full: true }, { k: 'next_leave', type: 'date' }, { k: 'attendance_status', opts: ['Present', 'Absent', 'On Leave'] }] },
  stalls: { pk: 'stall_id', fields: [{ k: 'stall_id', req: true, createOnly: true }, { k: 'status', opts: ['Available', 'Occupied', 'Maintenance'] }, { k: 'size', opts: ['Standard', 'Large'] }, { k: 'location_id', ref: 'locations', lab: 'zone_name' }] },
  horses: { pk: 'horse_id', fields: [{ k: 'horse_code', req: true }, { k: 'name', req: true }, { k: 'birth_date', type: 'date' }, { k: 'breed' }, { k: 'gender', opts: ['Male', 'Female'] }, { k: 'coat_color' }, { k: 'nationality' }, { k: 'owner_member_id', ref: 'members', lab: 'name' }, { k: 'assigned_trainer_staff_id', ref: 'staff', lab: 'name' }, { k: 'assigned_veterinarian_staff_id', ref: 'staff', lab: 'name' }, { k: 'stall_id', ref: 'stalls', lab: 'stall_id' }, { k: 'status', opts: ['Active', 'Retired', 'Sold'] }, { k: 'achievements', type: 'textarea' }, { k: 'health_status', opts: ['Excellent', 'Good', 'Under Observation', 'In Treatment'] }, { k: 'race_readiness', opts: ['Race Ready', 'Training', 'Resting', 'Not Racing'] }, { k: 'image_url', type: 'image' }, { k: 'description', type: 'textarea', full: true }] },
  events: { pk: 'event_id', fields: [{ k: 'event_code', req: true }, { k: 'event_name', req: true }, { k: 'event_type', opts: ['Competition', 'Training', 'Workshop', 'Race', 'Lesson'], req: true }, { k: 'event_date', type: 'datetime-local', req: true }, { k: 'start_at', type: 'datetime-local' }, { k: 'end_at', type: 'datetime-local' }, { k: 'location_id', ref: 'locations', lab: 'zone_name' }, { k: 'payment', type: 'number', min: 0, step: '0.01' }, { k: 'status', opts: ['Scheduled', 'Completed', 'Cancelled'] }, { k: 'description', type: 'textarea', full: true }, { k: 'registration_deadline', type: 'datetime-local' }, { k: 'capacity', type: 'number', min: 1, step: '1' }, { k: 'image_url', type: 'url' }] },
  inventory: { pk: 'item_id', fields: [{ k: 'item_code', req: true }, { k: 'item_name', req: true }, { k: 'category', opts: ['Feed', 'Equipment', 'Medical', 'Cleaning'], req: true }, { k: 'quantity_in_stock', type: 'number', min: 0, step: '1' }, { k: 'reorder_level', type: 'number', min: 0, step: '1' }, { k: 'unit' }, { k: 'notes', type: 'textarea', full: true }] },
  bookings: { pk: 'booking_id', fields: [{ k: 'booking_code', req: true }, { k: 'service_plan', opts: ['Single session', 'Individual training', 'Monthly owned-horse training', 'Monthly horse boarding', 'EquiCare Youth Academy (12-18)', 'Training venue rental', 'Race venue rental'] }, { k: 'booking_type', opts: ['Training', 'Veterinary', 'Grooming', 'Equipment', 'Lesson'], req: true }, { k: 'booking_datetime', type: 'datetime-local', req: true }, { k: 'duration_min', type: 'number', min: 1, step: '1' }, { k: 'booking_status', opts: ['Pending', 'Confirmed', 'Completed', 'Cancelled'] }, { k: 'horse_id', ref: 'horses', lab: 'name' }, { k: 'client_horse_name' }, { k: 'client_horse_breed' }, { k: 'client_horse_gender' }, { k: 'client_horse_birth_date', type: 'date' }, { k: 'client_horse_notes', type: 'textarea', full: true }, { k: 'rider_name' }, { k: 'rider_birth_date', type: 'date' }, { k: 'rider_gender' }, { k: 'guardian_contact' }, { k: 'monthly_fee', type: 'number', min: 0, step: '0.01' }, { k: 'booking_fee', type: 'number', min: 0, step: '0.01' }, { k: 'member_id', ref: 'members', lab: 'name' }, { k: 'staff_id', ref: 'staff', lab: 'name' }, { k: 'location_id', ref: 'locations', lab: 'zone_name' }, { k: 'notes', type: 'textarea', full: true }] },
  'service-rates': { pk: 'service_code', fields: [{ k: 'service_code', req: true, createOnly: true }, { k: 'service_name', req: true }, { k: 'fee', type: 'number', min: 0, step: '0.01', req: true }, { k: 'billing_period', req: true }] },
  payments: { pk: 'payment_id', fields: [{ k: 'member_id', ref: 'members', lab: 'name' }, { k: 'booking_id', ref: 'bookings', lab: 'booking_type' }, { k: 'event_id', ref: 'events', lab: 'event_name' }, { k: 'amount', type: 'number', min: 0, step: '0.01', req: true }, { k: 'payment_date', type: 'date', req: true }, { k: 'payment_method', opts: ['Cash', 'Card', 'Bank Transfer', 'Other'], req: true }, { k: 'payment_status', opts: ['Paid', 'Pending', 'Cancelled', 'Refunded'] }, { k: 'currency', value: 'JOD' }, { k: 'notes', type: 'textarea', full: true }] },
  announcements: { pk: 'announcement_id', fields: [{ k: 'title', req: true }, { k: 'body', type: 'textarea', req: true, full: true }, { k: 'published_at', type: 'datetime-local' }, { k: 'is_published', type: 'checkbox' }] },
  'calendar-entries': { pk: 'calendar_entry_id', fields: [{ k: 'title', req: true }, { k: 'entry_type', opts: ['Cleaning', 'Registration deadline', 'Appointment', 'Other'], req: true }, { k: 'start_at', type: 'datetime-local', req: true }, { k: 'end_at', type: 'datetime-local', req: true }, { k: 'horse_id', ref: 'horses', lab: 'name' }, { k: 'staff_id', ref: 'staff', lab: 'name' }, { k: 'member_id', ref: 'members', lab: 'name' }, { k: 'location_id', ref: 'locations', lab: 'zone_name' }, { k: 'status', opts: ['Scheduled', 'Completed', 'Cancelled'] }] },
};

const SUPPORT = {
  photos: { title: 'photographs', fields: [{ k: 'file_url', req: true }, { k: 'caption' }, { k: 'is_primary', type: 'checkbox' }] },
  medical: { title: 'medical', fields: [{ k: 'record_type', req: true }, { k: 'visit_date', type: 'date', req: true }, { k: 'veterinarian_staff_id', ref: 'staff', lab: 'name' }, { k: 'diagnosis', full: true }, { k: 'treatment', full: true }, { k: 'notes', type: 'textarea', full: true }, { k: 'next_due_date', type: 'date' }] },
  care: { title: 'care', fields: [{ k: 'care_type', req: true }, { k: 'performed_at', type: 'datetime-local', req: true }, { k: 'staff_id', ref: 'staff', lab: 'name' }, { k: 'notes', type: 'textarea', full: true }] },
  training: { title: 'training', fields: [{ k: 'training_date', type: 'date', req: true }, { k: 'training_type', req: true }, { k: 'staff_id', ref: 'staff', lab: 'name' }, { k: 'rating', type: 'number', min: 1, max: 5, step: 1 }, { k: 'progress_notes', type: 'textarea', full: true }] },
};

const state = {
  lang: localStorage.getItem('anan-lang') || 'en', user: null, route: 'dashboard', profileId: null, cache: {}, search: '', statusFilter: '', calendarView: 'month', calendarDate: new Date(), globalSearchTimer: null, racesTimer: null, liveRefreshTimer: null, gameRound: 1, gameScore: 0, gameHorse: null, gameChoices: [], gameAnswered: false,
};

const LOCAL_FILE_MODE = window.location.protocol === 'file:';
const OFFLINE_USER = { user_id: 1, username: 'admin', display_name: 'System Administrator', email: null, roles: ['Administrator'], permissions: ['dashboard.view', 'calendar.view', 'calendar.manage', 'reports.export', 'users.manage', 'staff.salary.read', 'veterinary.records.read', 'competition.manage', 'documents.read', 'documents.write', 'horses.history', ...Object.keys(ENT).flatMap((route) => [`${route}.read`, `${route}.write`])] };
const OFFLINE_DATA = {
  locations: [
    { location_id: 1, location_code: 'LOC-01', zone_name: 'Main Stable & Barn A', address: 'Al-Karak Equestrian Road, Main Wing', website: 'https://equicare-stable.vercel.app/barn-a', description: 'Main horse accommodation and care wing.', map_url: '' },
    { location_id: 2, location_code: 'LOC-02', zone_name: 'VIP Stable & Barn B', address: 'Al-Karak Equestrian Road, North Wing', website: 'https://equicare-stable.vercel.app/barn-b', description: 'Premium horse accommodation wing.', map_url: '' },
    { location_id: 3, location_code: 'LOC-03', zone_name: 'Heavy Draft Barn C', address: 'Al-Karak Equestrian Road, West Wing', website: 'https://equicare-stable.vercel.app/barn-c', description: 'Large and draft horse accommodation wing.', map_url: '' },
    { location_id: 4, location_code: 'LOC-04', zone_name: 'Outdoor Jumping Arena', address: 'Al-Karak Equestrian Road, South Field', website: 'https://equicare-stable.vercel.app/arena', description: 'Outdoor training and jumping arena.', map_url: '' },
  ],
  members: [
    { member_id: 1, member_code: 'MEM-101', name: 'Kareem Al-Rawashdeh', gender: 'Male', phone: '+962791112233', join_date: '2024-01-15', membership_type: 'Premium', status: 'Active', notes: '' },
    { member_id: 2, member_code: 'MEM-102', name: 'Salma Al-Qaisi', gender: 'Female', phone: '+962782223344', join_date: '2024-04-10', membership_type: 'Premium', status: 'Active', notes: '' },
    { member_id: 3, member_code: 'MEM-103', name: 'Yousef Al-Hazaimeh', gender: 'Male', phone: '+962773334455', join_date: '2025-02-20', membership_type: 'Basic', status: 'Active', notes: '' },
    { member_id: 4, member_code: 'MEM-104', name: 'Dana Al-Mousa', gender: 'Female', phone: '+962794445566', join_date: '2025-08-05', membership_type: 'Basic', status: 'Active', notes: '' },
    { member_id: 5, member_code: 'MEM-105', name: 'Hamza Al-Maaytah', gender: 'Male', phone: '+962785556677', join_date: '2026-01-12', membership_type: 'Premium', status: 'Active', notes: 'VIP Owner membership.' },
  ],
  staff: [
    { staff_id: '9901045123', name: 'Dr. Tariq Al-Majali', phone: '+962795551101', job_title: 'Veterinarian', salary: 1400, hire_date: '2022-03-15', shift: 'Morning', status: 'Active', specialization: 'Equine internal medicine', next_leave: '2027-01-08', attendance_status: 'Present' },
    { staff_id: '9882034890', name: 'Dr. Layla Haddad', phone: '+962785552202', job_title: 'Veterinarian', salary: 1450, hire_date: '2021-09-01', shift: 'Evening', status: 'Active', specialization: 'Sports medicine and nutrition', next_leave: '2027-01-12', attendance_status: 'Present' },
    { staff_id: '9921087654', name: 'Capt. Zaid Al-Tarawneh', phone: '+962775553303', job_title: 'Trainer', salary: 1100, hire_date: '2023-01-10', shift: 'Morning', status: 'Active', specialization: 'Jumping and flatwork', next_leave: '2027-01-18', attendance_status: 'Present' },
    { staff_id: '9952065432', name: 'Capt. Nour Al-Khatib', phone: '+962795554404', job_title: 'Trainer', salary: 1050, hire_date: '2023-06-20', shift: 'Evening', status: 'Active', specialization: 'Dressage and young horse training', next_leave: '2027-01-20', attendance_status: 'On Leave' },
    { staff_id: '9981098765', name: 'Omar Al-Batayneh', phone: '+962785555505', job_title: 'Groom', salary: 600, hire_date: '2024-02-01', shift: 'Morning', status: 'Active', specialization: 'Daily grooming and stable care', next_leave: '2027-01-10', attendance_status: 'Present' },
    { staff_id: '9992011223', name: 'Rami Al-Dmour', phone: '+962775556606', job_title: 'Groom', salary: 600, hire_date: '2024-05-15', shift: 'Night', status: 'Active', specialization: 'Night barn care and equipment', next_leave: '2027-01-25', attendance_status: 'Present' },
  ],
  stalls: [
    { stall_id: 'A-01', status: 'Occupied', size: 'Large', location_id: 1 }, { stall_id: 'A-02', status: 'Occupied', size: 'Large', location_id: 1 },
    { stall_id: 'A-03', status: 'Occupied', size: 'Standard', location_id: 1 }, { stall_id: 'A-04', status: 'Occupied', size: 'Large', location_id: 1 },
    { stall_id: 'B-01', status: 'Occupied', size: 'Large', location_id: 2 }, { stall_id: 'B-02', status: 'Occupied', size: 'Standard', location_id: 2 },
    { stall_id: 'B-03', status: 'Occupied', size: 'Standard', location_id: 2 }, { stall_id: 'B-04', status: 'Occupied', size: 'Standard', location_id: 2 },
    { stall_id: 'C-01', status: 'Occupied', size: 'Large', location_id: 3 }, { stall_id: 'C-02', status: 'Occupied', size: 'Large', location_id: 3 },
    { stall_id: 'C-03', status: 'Available', size: 'Large', location_id: 3 }, { stall_id: 'A-05', status: 'Maintenance', size: 'Standard', location_id: 1 },
  ],
  horses: [
    { horse_id: 1, horse_code: 'H-001', name: 'Al-Adham', birth_date: '2019-04-12', breed: 'Arabian', gender: 'Male', coat_color: 'Bay', nationality: 'Jordanian Arabian', owner_member_id: 1, assigned_trainer_staff_id: '9921087654', assigned_veterinarian_staff_id: '9901045123', stall_id: 'A-01', status: 'Active', achievements: 'Regional endurance champion 2025', health_status: 'Excellent', race_readiness: 'Race Ready', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arabian_horse.jpg', description: 'Jordanian Arabian registered for endurance and training.' },
    { horse_id: 2, horse_code: 'H-002', name: 'Royal Windsor', birth_date: '2018-06-25', breed: 'Thoroughbred', gender: 'Male', coat_color: 'Chestnut', nationality: 'British Thoroughbred', owner_member_id: 1, assigned_trainer_staff_id: '9921087654', assigned_veterinarian_staff_id: '9901045123', stall_id: 'A-02', status: 'Active', achievements: '3rd place, Spring Show 2026', health_status: 'Excellent', race_readiness: 'Race Ready', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thoroughbred_horse.jpg', description: 'British Thoroughbred prepared for racing and jumping.' },
    { horse_id: 3, horse_code: 'H-003', name: 'Dakota Belle', birth_date: '2020-02-14', breed: 'Quarter Horse', gender: 'Female', coat_color: 'Palomino', nationality: 'American Quarter Horse', owner_member_id: 3, assigned_trainer_staff_id: '9952065432', assigned_veterinarian_staff_id: '9882034890', stall_id: 'A-03', status: 'Active', achievements: 'Western trail qualifier', health_status: 'Good', race_readiness: 'Training', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/American_Quarter_Horse.jpg', description: 'Versatile Quarter Horse trained for Western disciplines.' },
    { horse_id: 4, horse_code: 'H-004', name: 'El Matador', birth_date: '2017-11-03', breed: 'Andalusian', gender: 'Male', coat_color: 'Grey', nationality: 'Spanish Andalusian', owner_member_id: 1, assigned_trainer_staff_id: '9921087654', assigned_veterinarian_staff_id: '9901045123', stall_id: 'A-04', status: 'Active', achievements: 'Dressage high-point finalist', health_status: 'Excellent', race_readiness: 'Training', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Andalusian_horse_mare.jpg', description: 'Spanish Andalusian known for collected dressage movement.' },
    { horse_id: 5, horse_code: 'H-005', name: 'Van Gogh', birth_date: '2019-08-19', breed: 'Friesian', gender: 'Male', coat_color: 'Black', nationality: 'Dutch Friesian', owner_member_id: 5, assigned_trainer_staff_id: '9952065432', assigned_veterinarian_staff_id: '9882034890', stall_id: 'B-01', status: 'Active', achievements: 'National beauty and harness finalist', health_status: 'Excellent', race_readiness: 'Training', image_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Friesian_Stallion.jpg', description: 'Dutch Friesian with a flowing mane and elevated movement.' },
    { horse_id: 6, horse_code: 'H-006', name: 'Altai Star', birth_date: '2021-01-30', breed: 'Akhal-Teke', gender: 'Female', coat_color: 'Golden dun', nationality: 'Turkmen Akhal-Teke', owner_member_id: 2, assigned_trainer_staff_id: '9952065432', assigned_veterinarian_staff_id: '9882034890', stall_id: 'B-02', status: 'Active', achievements: 'Endurance stage winner 2025', health_status: 'Good', race_readiness: 'Race Ready', image_url: 'https://upload.wikimedia.org/wikipedia/commons/8/83/Dagat-Geli.jpg', description: 'Rare metallic-coated Akhal-Teke built for endurance.' },
    { horse_id: 7, horse_code: 'H-007', name: 'Cheyenne', birth_date: '2018-09-10', breed: 'Appaloosa', gender: 'Female', coat_color: 'Bay leopard', nationality: 'American Appaloosa', owner_member_id: 4, assigned_trainer_staff_id: '9952065432', assigned_veterinarian_staff_id: '9901045123', stall_id: 'B-03', status: 'Active', achievements: 'Regional trail champion', health_status: 'Excellent', race_readiness: 'Resting', image_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Appyfoal.jpg', description: 'Versatile Appaloosa with a distinctive spotted coat.' },
    { horse_id: 8, horse_code: 'H-008', name: 'Boston Ranger', birth_date: '2016-05-22', breed: 'Morgan', gender: 'Male', coat_color: 'Dark bay', nationality: 'American Morgan', owner_member_id: 2, assigned_trainer_staff_id: '9921087654', assigned_veterinarian_staff_id: '9882034890', stall_id: 'B-04', status: 'Active', achievements: 'Carriage and versatility title', health_status: 'Good', race_readiness: 'Training', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Morgan_horse.jpg', description: 'Compact Morgan known for endurance and willing character.' },
    { horse_id: 9, horse_code: 'H-009', name: 'Highland Wallace', birth_date: '2017-07-07', breed: 'Clydesdale', gender: 'Male', coat_color: 'Bay with white blaze', nationality: 'Scottish Clydesdale', owner_member_id: 4, assigned_trainer_staff_id: '9921087654', assigned_veterinarian_staff_id: '9901045123', stall_id: 'C-01', status: 'Active', achievements: 'Heavy horse parade award', health_status: 'Excellent', race_readiness: 'Resting', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Clydesdale_horse.jpg', description: 'Large Clydesdale draft horse with a calm temperament.' },
    { horse_id: 10, horse_code: 'H-010', name: 'King Arthur', birth_date: '2018-12-15', breed: 'Shire', gender: 'Male', coat_color: 'Grey', nationality: 'English Shire', owner_member_id: 5, assigned_trainer_staff_id: '9952065432', assigned_veterinarian_staff_id: '9882034890', stall_id: 'C-02', status: 'Active', achievements: 'County draft work champion', health_status: 'Good', race_readiness: 'Resting', image_url: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Shire.jpg', description: 'English Shire with exceptional size and gentle nature.' },
  ],
  events: [
    { event_id: 1, event_name: 'Spring Showcase', event_type: 'Competition', event_date: '2027-02-14T10:00', start_at: '2027-02-14T10:00', end_at: '2027-02-14T14:00', location_id: 3, payment: 50, status: 'Scheduled', description: 'Season opening competition schedule.', registration_deadline: '2027-02-01T23:59', capacity: 20, image_url: '' },
    { event_id: 2, event_name: 'Arabian Sprint Race', event_type: 'Race', event_date: '2027-03-05T15:00', start_at: '2027-03-05T15:00', end_at: '2027-03-05T17:00', location_id: 3, payment: 35, status: 'Scheduled', description: 'Timed race schedule for registered riders.', registration_deadline: '2027-02-20T23:59', capacity: 12, image_url: '' },
    { event_id: 4, event_name: 'Inan Endurance Cup', event_type: 'Race', event_date: '2027-04-18T08:30', start_at: '2027-04-18T08:30', end_at: '2027-04-18T13:00', location_id: 4, payment: 45, status: 'Scheduled', description: 'A 40 km endurance race for race-ready Arabian and Akhal-Teke horses.', registration_deadline: '2027-04-10T23:59', capacity: 16, image_url: '' },
    { event_id: 3, event_name: 'Weekly Riding Lesson', event_type: 'Lesson', event_date: '2027-01-08T09:00', start_at: '2027-01-08T09:00', end_at: '2027-01-08T10:00', location_id: 3, payment: 15, status: 'Scheduled', description: 'Group riding lesson with a trained instructor.', registration_deadline: '2027-01-07T23:59', capacity: 8, image_url: '' },
  ],
  inventory: [
    { item_id: 1, item_name: 'Barley', category: 'Feed', quantity_in_stock: 40, reorder_level: 10, unit: 'kg', notes: 'Daily feed supply.' },
    { item_id: 2, item_name: 'Hoof oil', category: 'Medical', quantity_in_stock: 3, reorder_level: 5, unit: 'bottle', notes: 'Reorder level reached.' },
    { item_id: 3, item_name: 'Saddle pad', category: 'Equipment', quantity_in_stock: 6, reorder_level: 2, unit: 'piece', notes: 'Training equipment.' },
    { item_id: 4, item_name: 'Stable disinfectant', category: 'Cleaning', quantity_in_stock: 2, reorder_level: 4, unit: 'bottle', notes: 'Cleaning supply below reorder level.' },
  ],
  bookings: [
    { booking_id: 1, booking_code: 'BK-101', booking_type: 'Veterinary', booking_datetime: '2026-12-26T10:00', duration_min: 45, booking_status: 'Confirmed', horse_id: 1, member_id: 1, staff_id: '9901045123', location_id: 1, event_id: null, notes: 'Routine veterinary review.' },
    { booking_id: 2, booking_code: 'BK-102', booking_type: 'Training', booking_datetime: '2026-12-26T11:30', duration_min: 60, booking_status: 'Confirmed', horse_id: 2, member_id: 2, staff_id: '9921087654', location_id: 4, event_id: null, notes: 'Flatwork and jumping session.' },
    { booking_id: 3, booking_code: 'BK-103', booking_type: 'Veterinary', booking_datetime: '2026-12-27T16:00', duration_min: 45, booking_status: 'Pending', horse_id: 5, member_id: 5, staff_id: '9882034890', location_id: 2, event_id: null, notes: 'Preventive veterinary appointment.' },
  ],
  payments: [
    { payment_id: 1, member_id: 1, booking_id: 1, event_id: null, amount: 40, payment_date: '2026-12-22', payment_method: 'Cash', payment_status: 'Paid', currency: 'JOD', notes: 'Training session payment.' },
    { payment_id: 2, member_id: 2, booking_id: null, event_id: 1, amount: 50, payment_date: '2026-12-22', payment_method: 'Bank Transfer', payment_status: 'Pending', currency: 'JOD', notes: 'Competition registration fee.' },
  ],
  announcements: [
    { announcement_id: 1, title: 'Welcome to Anan', body: 'The stable operations centre is ready for daily care, events and member services.', published_at: '2026-12-23T09:00', is_published: 1 },
    { announcement_id: 2, title: 'Spring showcase planning', body: 'Competition registration and resource planning are available from the events page.', published_at: '2026-12-23T08:00', is_published: 1 },
  ],
  'calendar-entries': [
    { calendar_entry_id: 1, title: 'Stable cleaning schedule', entry_type: 'Cleaning', start_at: '2027-01-07T07:00', end_at: '2027-01-07T08:00', horse_id: null, staff_id: null, member_id: null, location_id: 2, status: 'Scheduled' },
    { calendar_entry_id: 2, title: 'Showcase registration deadline', entry_type: 'Registration deadline', start_at: '2027-02-01T23:59', end_at: '2027-02-01T23:59', horse_id: null, staff_id: null, member_id: null, location_id: 3, event_id: 1, status: 'Scheduled' },
  ],
};
OFFLINE_DATA.photos = [
  { photo_id: 1, horse_id: 1, file_url: 'img/pdf-49.jpg', caption: 'Al-Adham — Arabian', is_primary: 1 },
  { photo_id: 2, horse_id: 2, file_url: 'img/pdf-73.jpg', caption: 'Royal Windsor — Thoroughbred', is_primary: 1 },
  { photo_id: 3, horse_id: 3, file_url: 'img/pdf-52.jpg', caption: 'Dakota Belle — Quarter Horse', is_primary: 1 },
  { photo_id: 4, horse_id: 4, file_url: 'img/pdf-55.jpg', caption: 'El Matador — Andalusian', is_primary: 1 },
  { photo_id: 5, horse_id: 5, file_url: 'img/pdf-61.jpg', caption: 'Van Gogh — Friesian', is_primary: 1 },
  { photo_id: 6, horse_id: 6, file_url: 'img/pdf-64.jpg', caption: 'Altai Star — Akhal-Teke', is_primary: 1 },
  { photo_id: 7, horse_id: 7, file_url: 'img/pdf-67.jpg', caption: 'Cheyenne — Appaloosa', is_primary: 1 },
  { photo_id: 8, horse_id: 8, file_url: 'img/pdf-70.jpg', caption: 'Boston Ranger — Morgan', is_primary: 1 },
  { photo_id: 9, horse_id: 9, file_url: 'img/pdf-58.jpg', caption: 'Highland Wallace — Clydesdale', is_primary: 1 },
  { photo_id: 10, horse_id: 10, file_url: 'img/pdf-52.jpg', caption: 'King Arthur — Shire', is_primary: 1 },
];
OFFLINE_DATA.medical = [{ medical_record_id: 1, horse_id: 1, record_type: 'Routine check', visit_date: '2026-12-20', veterinarian_staff_id: '9901045123', diagnosis: 'Annual wellness review', treatment: 'Vaccination and hoof inspection', notes: 'Fit for training.', next_due_date: '2027-06-20' }];
OFFLINE_DATA.care = [{ care_record_id: 1, horse_id: 9, care_type: 'Grooming', performed_at: '2026-12-28T09:00', staff_id: '9981098765', notes: 'Full grooming and hoof cleaning completed.' }];
OFFLINE_DATA.training = [{ training_record_id: 1, horse_id: 2, staff_id: '9921087654', training_date: '2026-12-24', training_type: 'Flatwork', progress_notes: 'Improved rhythm and balanced turns.', rating: 5 }];
OFFLINE_DATA.competitions = [{ horse_id: 1, event_id: 1, event_name: 'Inan Autumn Show Jumping Cup', event_date: '2027-01-15T09:00', event_type: 'Competition', result: 'Entry confirmed', ranking: null, score: null }];
OFFLINE_DATA.documents = [{ document_id: 1, horse_id: 1, title: 'Care plan', document_type: 'Reference', file_url: '#', access_scope: 'Private', created_at: '2026-12-23T09:00' }];
OFFLINE_DATA.participants = [{ registration_id: 1, event_id: 1, member_id: 1, member_name: 'Kareem Al-Rawashdeh', horse_id: 1, horse_name: 'Al-Adham', rider_name: 'Kareem Al-Rawashdeh', registration_status: 'Registered' }, { registration_id: 2, event_id: 1, member_id: 2, member_name: 'Salma Al-Qaisi', horse_id: 2, horse_name: 'Royal Windsor', rider_name: 'Salma Al-Qaisi', registration_status: 'Registered' }];
OFFLINE_DATA.results = [{ result_id: 1, event_id: 1, horse_id: 1, horse_name: 'Al-Adham', member_id: 1, member_name: 'Kareem Al-Rawashdeh', result: 'Entry confirmed', ranking: null, score: null, is_official: 0, notes: 'Competition record in preparation.' }];
OFFLINE_DATA.activities = [{ activity_id: 1, member_id: 1, activity_type: 'Membership', description: 'Member registration completed.', activity_date: '2026-01-10' }, { activity_id: 2, member_id: 2, activity_type: 'Booking', description: 'Veterinary appointment requested.', activity_date: '2027-01-06' }];
OFFLINE_DATA.transactions = [{ transaction_id: 1, item_id: 1, transaction_type: 'IN', quantity: 50, reference: 'Opening stock', created_at: '2026-12-23T09:00' }, { transaction_id: 2, item_id: 2, transaction_type: 'OUT', quantity: 2, reference: 'Care usage', created_at: '2026-12-23T09:00' }];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const t = (key) => T[key] ? T[key][state.lang === 'ar' ? 0 : 1] : key;
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const can = (permission) => Boolean(state.user?.permissions?.includes(permission));
const human = (key) => t(`f_${key}`) === `f_${key}` ? key.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()) : t(`f_${key}`);
const initials = (name) => String(name || 'EA').split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
const formatDate = (value, withTime = false) => { if (!value) return '—'; const date = new Date(String(value).replace(' ', 'T')); if (Number.isNaN(date.getTime())) return String(value); return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-JO' : 'en-GB', withTime ? { dateStyle: 'medium', timeStyle: 'short' } : { dateStyle: 'medium' }).format(date); };
const formatCurrency = (value) => `${Number(value || 0).toFixed(2)} ${state.lang === 'ar' ? 'د.أ' : 'JOD'}`;
const horseImageFallback = `onerror="this.onerror=null;this.src='/img/inan-cover.png';"`;
const inputValue = (value) => value == null ? '' : String(value).replace(' ', 'T').slice(0, 16);
const dayKey = (date) => { const y = date.getFullYear(); const m = String(date.getMonth() + 1).padStart(2, '0'); const d = String(date.getDate()).padStart(2, '0'); return `${y}-${m}-${d}`; };
const titleForRoute = (route) => ({ 'horse-profile': t('horseProfile'), 'member-profile': t('memberProfile'), 'staff-profile': t('staffProfile'), 'event-profile': t('eventProfile'), 'location-profile': t('locationProfile'), 'booking-ticket': 'Booking ticket', 'source-file': 'INAN · EquiCare Source', races: t('races') }[route] || t(route));

const offlineClone = (value) => JSON.parse(JSON.stringify(value));
const offlineFind = (route, idValue) => { const meta = ENT[route]; return (OFFLINE_DATA[route] || []).find((row) => String(row[meta.pk]) === String(idValue)); };
function offlineDashboard() {
  const upcoming = [
    ...OFFLINE_DATA.events.filter((item) => item.status !== 'Cancelled').map((item) => ({ kind: 'event', id: item.event_id, title: item.event_name, start: item.event_date, end: item.end_at })),
    ...OFFLINE_DATA.bookings.filter((item) => item.booking_status !== 'Cancelled').map((item) => ({ kind: 'booking', id: item.booking_id, title: item.booking_type, start: item.booking_datetime, end: item.booking_datetime })),
    ...OFFLINE_DATA['calendar-entries'].filter((item) => item.status !== 'Cancelled').map((item) => ({ kind: 'calendar', id: item.calendar_entry_id, title: item.title, start: item.start_at, end: item.end_at })),
  ].sort((a, b) => String(a.start).localeCompare(String(b.start))).slice(0, 8);
  const horsePhotos = ['img/pdf-49.jpg','img/pdf-73.jpg','img/pdf-52.jpg','img/pdf-55.jpg','img/pdf-61.jpg','img/pdf-64.jpg','img/pdf-67.jpg','img/pdf-70.jpg','img/pdf-58.jpg','img/pdf-52.jpg'];
  return { horses: OFFLINE_DATA.horses.length, members: OFFLINE_DATA.members.length, staff: OFFLINE_DATA.staff.length, stallsAvailable: OFFLINE_DATA.stalls.filter((item) => item.status === 'Available').length, stallsOccupied: OFFLINE_DATA.stalls.filter((item) => item.status === 'Occupied').length, upcomingEvents: OFFLINE_DATA.events.filter((item) => item.status === 'Scheduled').length, upcomingCompetitions: OFFLINE_DATA.events.filter((item) => ['Competition', 'Race'].includes(item.event_type) && item.status === 'Scheduled').length, pendingBookings: OFFLINE_DATA.bookings.filter((item) => item.booking_status === 'Pending').length, lowStock: OFFLINE_DATA.inventory.filter((item) => item.quantity_in_stock <= item.reorder_level), featuredHorses: OFFLINE_DATA.horses.map((horse, index) => ({ ...horse, file_url: horse.image_url || horsePhotos[index] })), stallMap: OFFLINE_DATA.stalls.map((stall) => ({ ...stall, horse_name: OFFLINE_DATA.horses.find((horse) => horse.stall_id === stall.stall_id)?.name || null })), announcements: OFFLINE_DATA.announcements, recentActivities: [{ action: 'Booking confirmed', resource: 'calendar', created_at: '2026-12-23T09:00' }, { action: 'Stock updated', resource: 'inventory', created_at: '2026-12-22T14:00' }], paymentTotals: { paid: 40, pending: 50 }, upcoming };
}

function offlineApi(method, url, body = {}) {
  const parsed = new URL(url, 'http://equicare.local');
  const path = parsed.pathname.replace(/^\/api\/?/, '');
  if (path === 'health') return { ok: true, service: 'Anan', previewMode: true, demoData: false };
  if (path === 'auth/preview' || path === 'auth/me') return { user: offlineClone(OFFLINE_USER) };
  if (path === 'auth/login') return { user: offlineClone(OFFLINE_USER) };
  if (path === 'auth/logout') return { ok: true };
  if (path === 'dashboard') return offlineDashboard();
  if (path === 'search') {
    const query = String(parsed.searchParams.get('q') || '').toLowerCase();
    const results = [];
    OFFLINE_DATA.horses.filter((item) => JSON.stringify(item).toLowerCase().includes(query)).forEach((item) => results.push({ id: item.horse_id, title: item.name, subtitle: item.breed, kind: 'horse', url: `/horses/${item.horse_id}` }));
    OFFLINE_DATA.members.filter((item) => JSON.stringify(item).toLowerCase().includes(query)).forEach((item) => results.push({ id: item.member_id, title: item.name, subtitle: item.phone, kind: 'member', url: `/members/${item.member_id}` }));
    OFFLINE_DATA.events.filter((item) => JSON.stringify(item).toLowerCase().includes(query)).forEach((item) => results.push({ id: item.event_id, title: item.event_name, subtitle: item.event_type, kind: 'event', url: `/events/${item.event_id}` }));
    OFFLINE_DATA.inventory.filter((item) => JSON.stringify(item).toLowerCase().includes(query)).forEach((item) => results.push({ id: item.item_id, title: item.item_name, subtitle: item.category, kind: 'inventory', url: '/inventory' }));
    OFFLINE_DATA.locations.filter((item) => JSON.stringify(item).toLowerCase().includes(query)).forEach((item) => results.push({ id: item.location_id, title: item.zone_name, subtitle: item.address, kind: 'location', url: `/locations/${item.location_id}` }));
    return { query, results: results.slice(0, 24) };
  }
  if (path === 'calendar') {
    const start = parsed.searchParams.get('start') || '1900'; const end = parsed.searchParams.get('end') || '2999';
    const items = [...offlineDashboard().upcoming].filter((item) => String(item.start) >= start && String(item.start) <= end);
    return { view: parsed.searchParams.get('view') || 'month', items };
  }
  if (path === 'races') {
    const now = new Date();
    const races = OFFLINE_DATA.events.filter((item) => item.event_type === 'Race' || item.event_type === 'Competition').map((event) => {
      const start = new Date(String(event.start_at || event.event_date).replace(' ', 'T'));
      const end = new Date(String(event.end_at || event.event_date).replace(' ', 'T'));
      let status = event.status;
      if (status !== 'Cancelled' && now >= end) status = 'Completed';
      else if (status !== 'Cancelled' && now >= start) status = 'Live';
      else if (status !== 'Cancelled') status = 'Upcoming';
      const participants = OFFLINE_DATA.participants.filter((item) => item.event_id === event.event_id);
      return { ...event, live_status: status, participants: participants.map((item) => ({ member_name: item.member_name, horse_name: item.horse_name, rider_name: item.rider_name, registration_status: item.registration_status })) };
    }).sort((a, b) => String(a.start_at).localeCompare(String(b.start_at)));
    return { races, generated_at: now.toISOString() };
  }
  const horseProfile = path.match(/^horses\/(\d+)\/profile$/);
  if (horseProfile) {
    const horse = offlineFind('horses', horseProfile[1]);
    return { horse: { ...horse, owner_name: OFFLINE_DATA.members.find((item) => item.member_id === horse?.owner_member_id)?.name || null, stall_status: OFFLINE_DATA.stalls.find((item) => item.stall_id === horse?.stall_id)?.status || null, stall_size: OFFLINE_DATA.stalls.find((item) => item.stall_id === horse?.stall_id)?.size || null }, photos: OFFLINE_DATA.photos.filter((item) => item.horse_id === Number(horseProfile[1])), medical: OFFLINE_DATA.medical.filter((item) => item.horse_id === Number(horseProfile[1])), care: OFFLINE_DATA.care.filter((item) => item.horse_id === Number(horseProfile[1])), training: OFFLINE_DATA.training.filter((item) => item.horse_id === Number(horseProfile[1])), bookings: OFFLINE_DATA.bookings.filter((item) => item.horse_id === Number(horseProfile[1])), competitions: OFFLINE_DATA.competitions.filter((item) => item.horse_id === Number(horseProfile[1])), documents: OFFLINE_DATA.documents.filter((item) => item.horse_id === Number(horseProfile[1])) };
  }
  const memberProfile = path.match(/^members\/(\d+)\/profile$/);
  if (memberProfile) { const member = offlineFind('members', memberProfile[1]); return { member, bookings: OFFLINE_DATA.bookings.filter((item) => item.member_id === Number(memberProfile[1])).map((item) => ({ ...item, horse_name: OFFLINE_DATA.horses.find((horse) => horse.horse_id === item.horse_id)?.name || null })), payments: OFFLINE_DATA.payments.filter((item) => item.member_id === Number(memberProfile[1])), activities: OFFLINE_DATA.activities.filter((item) => item.member_id === Number(memberProfile[1])), registrations: OFFLINE_DATA.participants.filter((item) => item.member_id === Number(memberProfile[1])) }; }
  const staffProfile = path.match(/^staff\/([^/]+)\/profile$/);
  if (staffProfile) { const staff = offlineFind('staff', staffProfile[1]); return { staff, bookings: OFFLINE_DATA.bookings.filter((item) => item.staff_id === staffProfile[1]).map((item) => ({ ...item, horse_name: OFFLINE_DATA.horses.find((horse) => horse.horse_id === item.horse_id)?.name || null, zone_name: OFFLINE_DATA.locations.find((location) => location.location_id === item.location_id)?.zone_name || null })) }; }
  const eventProfile = path.match(/^events\/(\d+)\/profile$/);
  if (eventProfile) { const event = offlineFind('events', eventProfile[1]); return { event: { ...event, zone_name: OFFLINE_DATA.locations.find((location) => location.location_id === event?.location_id)?.zone_name || null }, participants: OFFLINE_DATA.participants.filter((item) => item.event_id === Number(eventProfile[1])), results: OFFLINE_DATA.results.filter((item) => item.event_id === Number(eventProfile[1])), payments: OFFLINE_DATA.payments.filter((item) => item.event_id === Number(eventProfile[1])) }; }
  const locationProfile = path.match(/^locations\/(\d+)\/profile$/);
  if (locationProfile) { const location = offlineFind('locations', locationProfile[1]); return { location, events: OFFLINE_DATA.events.filter((item) => item.location_id === Number(locationProfile[1])), bookings: OFFLINE_DATA.bookings.filter((item) => item.location_id === Number(locationProfile[1])), stalls: OFFLINE_DATA.stalls.filter((item) => item.location_id === Number(locationProfile[1])) }; }
  const transactionProfile = path.match(/^inventory\/(\d+)\/transactions$/);
  if (transactionProfile) {
    if (method === 'POST') { const item = offlineFind('inventory', transactionProfile[1]); const quantity = Number(body.quantity || 0); const type = String(body.transaction_type || 'IN'); if (type === 'IN') item.quantity_in_stock += quantity; if (type === 'OUT') item.quantity_in_stock = Math.max(0, item.quantity_in_stock - quantity); if (type === 'ADJUSTMENT') item.quantity_in_stock = quantity; OFFLINE_DATA.transactions.push({ transaction_id: OFFLINE_DATA.transactions.length + 1, item_id: Number(transactionProfile[1]), transaction_type: type, quantity, reference: body.reference || '', created_at: new Date().toISOString() }); return { ok: true, quantity_in_stock: item.quantity_in_stock }; }
    return { item: offlineFind('inventory', transactionProfile[1]), transactions: OFFLINE_DATA.transactions.filter((item) => item.item_id === Number(transactionProfile[1])) };
  }
  const participantPath = path.match(/^events\/(\d+)\/participants$/);
  if (participantPath) { if (method === 'POST') { const next = { ...body, registration_id: OFFLINE_DATA.participants.length + 1, event_id: Number(participantPath[1]), member_name: OFFLINE_DATA.members.find((item) => String(item.member_id) === String(body.member_id))?.name || null, horse_name: OFFLINE_DATA.horses.find((item) => String(item.horse_id) === String(body.horse_id))?.name || null }; OFFLINE_DATA.participants.push(next); return { id: next.registration_id }; } return OFFLINE_DATA.participants.filter((item) => item.event_id === Number(participantPath[1])); }
  const resultPath = path.match(/^events\/(\d+)\/results$/);
  if (resultPath) { if (method === 'POST') { const next = { ...body, result_id: OFFLINE_DATA.results.length + 1, event_id: Number(resultPath[1]), horse_name: OFFLINE_DATA.horses.find((item) => String(item.horse_id) === String(body.horse_id))?.name || null, member_name: OFFLINE_DATA.members.find((item) => String(item.member_id) === String(body.member_id))?.name || null, is_official: body.is_official ? 1 : 0 }; OFFLINE_DATA.results.push(next); return { id: next.result_id }; } return OFFLINE_DATA.results.filter((item) => item.event_id === Number(resultPath[1])); }
  if (path === 'role-permissions') return { roles: [{ role_id: 1, name: 'Administrator', description: 'Full operational access' }], permissions: [], links: [] };
  if (path === 'roles') return [{ role_id: 1, name: 'Administrator' }];
  if (path === 'permissions') return [];
  if (path === 'users') return [{ user_id: 1, username: 'admin', display_name: 'System Administrator', roles: 'Administrator', is_active: 1 }];
  const segments = path.split('/').filter(Boolean);
  const route = segments[0];
  if (!OFFLINE_DATA[route]) return { ok: true };
  const meta = ENT[route];
  const rows = OFFLINE_DATA[route];
  if (method === 'GET') { const query = parsed.searchParams.get('q'); return query ? offlineClone(rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query.toLowerCase()))) : offlineClone(rows); }
  if (method === 'POST') { const key = meta.pk; const next = typeof rows[0]?.[key] === 'string' ? `${route.toUpperCase()}-${String(rows.length + 1).padStart(4, '0')}` : Math.max(0, ...rows.map((row) => Number(row[key]) || 0)) + 1; const record = { ...body, [key]: next }; rows.push(record); return { id: next }; }
  if (method === 'PUT') { const record = rows.find((row) => String(row[meta.pk]) === String(segments[1])); if (record) Object.assign(record, body); return { ok: true }; }
  if (method === 'DELETE') { const index = rows.findIndex((row) => String(row[meta.pk]) === String(segments[1])); if (index >= 0) rows.splice(index, 1); return { ok: true }; }
  return { ok: true };
}

async function api(method, url, body) {
  if (LOCAL_FILE_MODE) throw new Error('Open EquiCare through its server to sign in and access live data.');
  const response = await fetch(url, { method, credentials: 'same-origin', headers: body === undefined ? {} : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401) { if (url !== '/api/auth/me') showAccessRequired(true); throw new Error('Authentication required'); }
  if (!response.ok) throw new Error(data.error || response.statusText || 'Request failed');
  return data;
}

async function load(route, force = false) { if (!force && state.cache[route]) return state.cache[route]; state.cache[route] = await api('GET', `/api/${route}`); return state.cache[route]; }
function clearCache(...routes) { routes.forEach((route) => delete state.cache[route]); }
function toast(message, error = false) { const node = $('#toast'); node.textContent = message; node.className = `toast show${error ? ' error' : ''}`; clearTimeout(toast.timer); toast.timer = setTimeout(() => { node.className = 'toast'; }, 3400); }

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach((node) => { node.textContent = t(node.dataset.t); });
  $('#languageButton').textContent = state.lang === 'ar' ? 'English' : 'العربية';
  $('#globalSearch').placeholder = t('globalSearch');
  if (state.user) renderNavigation();
}

async function globalSearch(query) {
  const resultsBox = $('#globalSearchResults');
  const value = String(query || '').trim();
  if (!resultsBox) return;
  if (value.length < 2) { resultsBox.hidden = true; resultsBox.innerHTML = ''; return; }
  try {
    const data = await api('GET', `/api/search?q=${encodeURIComponent(value)}`);
    const icon = { horse: '♞', member: '♙', event: '✦', inventory: '▤', location: '⌖' };
    resultsBox.innerHTML = data.results?.length ? data.results.map((item) => `<button class="global-search-result" type="button" data-search-url="${esc(item.url)}"><span>${icon[item.kind] || '⌕'}</span><span><strong>${esc(item.title)}</strong><small>${esc(item.subtitle || item.kind)}</small></span></button>`).join('') : `<div class="empty-state">${esc(t('noRecords'))}</div>`;
    resultsBox.hidden = false;
  } catch (_error) { resultsBox.hidden = true; }
}

function openSearchResult(url) {
  const path = String(url || '/');
  const match = path.match(/^\/(horses|members|staff|events|locations)\/(\d+|[^/]+)$/);
  if (match) {
    const route = { horses: 'horse-profile', members: 'member-profile', staff: 'staff-profile', events: 'event-profile', locations: 'location-profile' }[match[1]];
    navigate(route, match[2]);
  } else navigate(path.replace(/^\//, '').split('/')[0] || 'dashboard');
}

function downloadFile(filename, content, type) {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function offlineCsv(rows) {
  return `\uFEFF${rows.map((row) => row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')}`;
}

function offlinePdf(lines) {
  const safeLines = lines.map((line) => String(line).replace(/[^\x20-\x7E]/g, '?').replace(/[()\\]/g, (character) => `\\${character}`));
  const content = ['BT', '/F1 11 Tf', '50 790 Td', ...safeLines.flatMap((line, index) => [index ? '0 -18 Td' : '', `(${line}) Tj`]), 'ET'].filter(Boolean).join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => { offsets[index + 1] = pdf.length; pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => String(offset).padStart(10, '0') + ' 00000 n ').join('\n')}\ntrailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}

function downloadOfflineReport(report) {
  const data = offlineDashboard();
  const rows = [
    ['Metric', 'Value'],
    ['Horses', data.horses], ['Active members', data.members], ['Staff', data.staff],
    ['Available stalls', data.stallsAvailable], ['Occupied stalls', data.stallsOccupied],
    ['Upcoming events', data.upcomingEvents], ['Upcoming competitions', data.upcomingCompetitions],
    ['Pending bookings', data.pendingBookings], [`Paid total (${state.lang === 'ar' ? 'د.أ' : 'JOD'})`, data.paymentTotals.paid], [`Pending total (${state.lang === 'ar' ? 'د.أ' : 'JOD'})`, data.paymentTotals.pending],
  ];
  if (report.endsWith('.csv')) downloadFile('anan-summary.csv', offlineCsv(rows), 'text/csv;charset=utf-8');
  else downloadFile('anan-summary.pdf', offlinePdf(rows.map((row) => row.join(': '))), 'application/pdf');
  toast(t('saved'));
}

function showAccessRequired(openLogin = false) {
  state.user = null;
  $('#sidebar').hidden = true;
  $('.global-search').hidden = true;
  $('#publicAuthActions').hidden = false;
  $('#userName').textContent = 'Visitor';
  $('#userRole').textContent = 'Inan Equestrian Club';
  $('#userAvatar').textContent = 'IC';
  $('#logoutButton').hidden = true;
  $('#appView').classList.remove('is-hidden');
  $('#main').innerHTML = `<section class="access-state panel panel-pad"><div class="access-icon">♞</div><h2>${esc(t('accessRequired'))}</h2><p>${esc(t('accessCopy'))}</p><div class="hero-actions"><button class="button button-primary" type="button" data-action="open-auth" data-page="login">Sign in</button><button class="button button-soft" type="button" data-action="open-auth" data-page="register">Create account</button><button class="button button-ghost" type="button" data-action="route" data-route="about">Explore the club</button></div></section>`;
  applyLanguage();
  if (openLogin) {
    openAuthPage('login');
  }
}

function openAuthPage(page) {
  $('#authLoginPage').hidden = page !== 'login';
  $('#authRegisterPage').hidden = page !== 'register';
  $('#loginError').textContent = '';
  $('#registerError').textContent = '';
  const dialog = $('#authDialog');
  if (dialog && !dialog.open) dialog.showModal();
}

function showPublicView() {
  state.user = null;
  $('#sidebar').hidden = true;
  $('.global-search').hidden = true;
  $('#userName').textContent = 'Visitor';
  $('#userRole').textContent = 'Inan Equestrian Club';
  $('#userAvatar').textContent = 'IC';
  $('#logoutButton').hidden = true;
  $('#publicAuthActions').hidden = false;
  $('#appView').classList.remove('is-hidden');
  startLiveRefresh();
  render();
}

function leaveAuthForClub() {
  state.route = 'about';
  state.profileId = null;
  if (!LOCAL_FILE_MODE) window.history.replaceState({}, '', '/about');
  const dialog = $('#authDialog');
  if (dialog?.open) dialog.close();
  showPublicView();
}

function startLiveRefresh() {
  if (state.liveRefreshTimer) return;
  state.liveRefreshTimer = window.setInterval(() => {
    const active = document.activeElement;
    if ((!state.user && state.route !== 'about') || $('#dialog')?.open || active?.matches('input, select, textarea')) return;
    state.cache = {};
    render();
  }, 30000);
}

function startIntro() {
  const screen = $('#introScreen');
  if (!screen) return;
  const progress = $('#introProgressBar');
  const countdown = $('#introCountdown');
  const progressTrack = $('.intro-progress', screen);
  const slides = $$('.intro-horse-slide', screen);
  const dots = $$('.intro-horse-dots span', screen);
  const duration = 10000;
  const startedAt = performance.now();
  let leaving = false;
  const update = () => {
    const elapsed = performance.now() - startedAt;
    const ratio = Math.min(1, elapsed / duration);
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    if (progressTrack) {
      progressTrack.setAttribute('aria-valuenow', String(Math.min(10, Math.ceil(ratio * 10))));
    }
    if (slides.length) {
      const activeIndex = Math.min(slides.length - 1, Math.floor(ratio * slides.length));
      slides.forEach((slide, index) => slide.classList.toggle('active', index === activeIndex));
      dots.forEach((dot, index) => dot.classList.toggle('active', index === activeIndex));
    }
    if (countdown) countdown.textContent = String(Math.max(0, Math.ceil((duration - elapsed) / 1000)));
    if (elapsed >= duration && !leaving) {
      leaving = true;
      screen.classList.add('intro-leave');
      window.setTimeout(() => screen.remove(), 720);
    }
  };
  update();
  const timer = window.setInterval(() => {
    update();
    if (leaving) window.clearInterval(timer);
  }, 80);
}

function showApp(user) {
  state.user = user;
  const authDialog = $('#authDialog');
  if (authDialog?.open) authDialog.close();
  $('#sidebar').hidden = false;
  $('.global-search').hidden = false;
  $('#publicAuthActions').hidden = true;
  $('#logoutButton').hidden = false;
  $('#appView').classList.remove('is-hidden');
  $('#userName').textContent = user.display_name;
  $('#userRole').textContent = (user.roles || []).join(', ');
  $('#userAvatar').textContent = initials(user.display_name);
  if ((user.roles || []).includes('Member') && !(user.roles || []).includes('Administrator')) {
    if (state.route === 'about') state.route = 'dashboard';
    if (state.route === 'bookings') state.route = 'my-bookings';
    if (state.route === 'dashboard') window.history.replaceState({}, '', '/');
    else if (state.route === 'my-bookings') window.history.replaceState({}, '', '/my-bookings');
  } else if (state.route === 'about' || state.route === 'my-bookings' || state.route === 'booking-ticket') {
    state.route = 'dashboard';
    window.history.replaceState({}, '', '/');
  }
  applyLanguage();
  render();
  startLiveRefresh();
}

function renderNavigation() {
  const memberOnly = (state.user?.roles || []).includes('Member') && !(state.user?.roles || []).includes('Administrator');
  const memberRoutes = ['my-bookings', 'academy-bookings', 'event-bookings', 'race-bookings', 'stall-bookings', 'venue-bookings'];
  const primary = NAV.filter(([route]) => route === 'about'
    || (memberRoutes.includes(route) ? memberOnly && can('member.bookings')
      : route === 'restock' ? can('inventory.restock')
        : route === 'calendar' ? can('calendar.view')
          : route === 'races' ? can('events.read')
            : route === 'game' ? can('dashboard.view')
              : route === 'dashboard' ? can('dashboard.view')
                : !memberOnly && route === 'bookings' ? can('bookings.read')
                  : can(`${route}.read`)));
  const admin = memberOnly ? [] : ADMIN_NAV.filter(([route]) => route === 'users' ? can('users.manage') : route === 'pages' || can(`${route}.read`));
  const navButton = ([route, icon]) => `<button class="nav-item${state.route === route ? ' active' : ''}" type="button" data-route="${route}"><span class="nav-icon">${icon}</span><span>${t(route)}</span></button>`;
  $('#primaryNav').innerHTML = primary.map(navButton).join('');
  $('#adminNav').innerHTML = admin.map(navButton).join('');
  $('.nav-label-spaced').hidden = admin.length === 0;
  $$('[data-permission]').forEach((node) => { node.hidden = !can(node.dataset.permission); });
  $('#pageTitle').textContent = titleForRoute(state.route);
}

function routeFromLocation() {
  const ticket = window.location.pathname.match(/^\/my-bookings\/(\d+)\/ticket\/?$/);
  if (ticket) { state.route = 'booking-ticket'; state.profileId = ticket[1]; return; }
  const eventTicket = window.location.pathname.match(/^\/event-bookings\/(\d+)\/ticket\/?$/);
  if (eventTicket) { state.route = 'event-ticket'; state.profileId = eventTicket[1]; return; }
  const source = window.location.pathname.match(/^\/source\/(html|css|javascript|node|sql)\/?$/);
  if (source) { state.route = 'source-file'; state.profileId = source[1]; return; }
  const detail = window.location.pathname.match(/^\/(horses|members|staff|events|locations)\/([^/]+)\/?$/);
  if (detail) {
    state.route = { horses: 'horse-profile', members: 'member-profile', staff: 'staff-profile', events: 'event-profile', locations: 'location-profile' }[detail[1]];
    state.profileId = detail[2];
    return;
  }
  const segment = window.location.pathname.replace(/^\//, '').split('/')[0];
  const memberRoutes = ['my-bookings', 'academy-bookings', 'event-bookings', 'race-bookings', 'stall-bookings', 'venue-bookings', 'game', 'event-ticket'];
  if (segment && (segment === 'dashboard' || segment === 'calendar' || segment === 'races' || segment === 'about' || memberRoutes.includes(segment) || segment === 'restock' || ENT[segment] || segment === 'users' || segment === 'pages')) state.route = segment;
}

function navigate(route, idValue = null, replace = false) {
  if (!state.user && route !== 'about') { openAuthPage('login'); return; }
  const memberOnly = (state.user?.roles || []).includes('Member') && !(state.user?.roles || []).includes('Administrator');
  if (memberOnly && route === 'bookings') route = 'my-bookings';
  if (!memberOnly && route === 'my-bookings') route = 'bookings';
  state.route = route; state.profileId = idValue;
  if (route !== 'races' && state.racesTimer) { window.clearInterval(state.racesTimer); state.racesTimer = null; }
  const detailPath = { 'horse-profile': 'horses', 'member-profile': 'members', 'staff-profile': 'staff', 'event-profile': 'events', 'location-profile': 'locations' }[route];
  const url = route === 'booking-ticket' ? `/my-bookings/${encodeURIComponent(idValue)}/ticket` : route === 'event-ticket' ? `/event-bookings/${encodeURIComponent(idValue)}/ticket` : route === 'source-file' ? `/source/${encodeURIComponent(idValue)}` : detailPath ? `/${detailPath}/${encodeURIComponent(idValue)}` : route === 'dashboard' ? '/' : `/${route}`;
  if (!LOCAL_FILE_MODE) window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
  $('#sidebar').classList.remove('open');
  if (!state.user && route === 'about') return showPublicView();
  render();
}

async function render() {
  if (!state.user && state.route !== 'about') return;
  if (state.user) {
    const memberOnly = (state.user.roles || []).includes('Member') && !(state.user.roles || []).includes('Administrator');
    const memberRoutes = ['my-bookings', 'academy-bookings', 'event-bookings', 'race-bookings', 'stall-bookings', 'venue-bookings', 'event-ticket'];
    if (memberOnly && state.route === 'bookings') {
      state.route = 'my-bookings';
      window.history.replaceState({}, '', '/my-bookings');
    } else if (!memberOnly && memberRoutes.includes(state.route)) {
      state.route = 'bookings';
      window.history.replaceState({}, '', '/bookings');
    }
    renderNavigation();
  } else $('#pageTitle').textContent = titleForRoute('about');
  const main = $('#main');
  main.innerHTML = `<div class="loading">${esc(t('loading'))}</div>`;
  try {
    if (state.route === 'about') await renderPublicStable(main);
    else if (['my-bookings', 'academy-bookings', 'stall-bookings'].includes(state.route)) await renderMemberBookings(main, state.route);
    else if (state.route === 'event-bookings') await renderEventBookings(main, 'event');
    else if (state.route === 'race-bookings') await renderEventBookings(main, 'race');
    else if (state.route === 'event-ticket') await renderEventTicket(main, state.profileId);
    else if (state.route === 'venue-bookings') await renderVenueBookings(main);
    else if (state.route === 'game') await renderGame(main);
    else if (state.route === 'booking-ticket') await renderBookingTicket(main, state.profileId);
    else if (state.route === 'source-file') await renderSourceFile(main, state.profileId);
    else if (state.route === 'restock') await renderRestock(main);
    else if (state.route === 'dashboard') await renderDashboard(main);
    else if (state.route === 'calendar') await renderCalendar(main);
    else if (state.route === 'races') await renderRaces(main);
    else if (state.route === 'horse-profile') { await renderHorseProfile(main, state.profileId); await appendHorseDocuments(main, state.profileId); }
    else if (state.route === 'member-profile') await renderMemberProfile(main, state.profileId);
    else if (state.route === 'staff-profile') await renderStaffProfile(main, state.profileId);
    else if (state.route === 'event-profile') { await renderEventProfile(main, state.profileId); appendEventManagementActions(main, state.profileId); }
    else if (state.route === 'location-profile') await renderLocationProfile(main, state.profileId);
    else if (state.route === 'users') await renderUsers(main);
    else if (state.route === 'pages') await renderPages(main);
    else if (ENT[state.route]) await renderEntity(main, state.route);
    else navigate('dashboard', null, true);
    main.focus({ preventScroll: true });
  } catch (error) { main.innerHTML = `<div class="panel panel-pad empty-state">${esc(error.message)}</div>`; }
}

function pageIntro(title, copy, actions = '') { return `<div class="page-intro"><div><h2>${esc(title)}</h2><p>${esc(copy)}</p></div><div class="page-actions">${actions}</div></div>`; }
function metric(label, value, icon) { return `<div class="metric-card"><div class="metric-label"><span>${esc(label)}</span><span class="metric-icon">${icon}</span></div><strong>${esc(value)}</strong></div>`; }
function statusPill(value) { const lower = String(value || '').toLowerCase(); const type = ['cancelled', 'sold', 'maintenance'].includes(lower) ? 'danger' : ['pending', 'scheduled', 'occupied'].includes(lower) ? 'warning' : ['completed', 'active', 'available', 'confirmed'].includes(lower) ? '' : 'neutral'; return `<span class="status-pill ${type}">${esc(value || '—')}</span>`; }

async function renderDashboard(main) {
  const data = await api('GET', '/api/dashboard');
  const memberOnly = (state.user.roles || []).includes('Member') && !(state.user.roles || []).includes('Administrator');
  const isAdministrator = (state.user.roles || []).includes('Administrator') || (state.user.roles || []).includes('Super Administrator');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t('goodMorning') : t('goodAfternoon');
  const upcoming = (data.upcoming || []).map((item) => `<li><span class="activity-bullet">${item.kind === 'booking' ? '◷' : item.kind === 'calendar' ? '◌' : '✦'}</span><span><strong>${esc(item.title)}</strong><small>${formatDate(item.start, true)}</small></span></li>`).join('');
  const low = isAdministrator ? (data.lowStock || []).map((item) => `<li><span>${esc(item.item_name)}</span><span class="stock-low">${esc(item.quantity_in_stock)} / ${esc(item.reorder_level)}</span></li>`).join('') : '';
  const featured = (data.featuredHorses || []).map((horse) => `<button class="featured-horse" type="button" data-horse-link="${esc(horse.horse_id)}"><span class="featured-horse-photo">${horse.image_url || horse.file_url ? `<img src="${esc(horse.image_url || horse.file_url)}" alt="${esc(horse.name)}" ${horseImageFallback}>` : '♞'}</span><span><strong>${esc(horse.name)}</strong><small>${esc(horse.breed || '—')} · ${esc(horse.gender || '—')}</small></span></button>`).join('');
  const stalls = (data.stallMap || []).map((stall) => `<button class="stall-card ${String(stall.status || '').toLowerCase()}" type="button" data-action="route" data-route="stalls"><strong>${esc(stall.stall_id)}</strong><span>${esc(stall.horse_name || t('stalls'))}</span><small>${statusPill(stall.status)}</small></button>`).join('');
  const announcements = (data.announcements || []).map((item, index) => `<article class="announcement-item${index === 0 ? ' announcement-featured' : ''}"><span class="announcement-dot">${index === 0 ? '◆' : '✦'}</span><div><span class="announcement-label">${index === 0 ? 'Stable notice' : 'Club update'}</span><strong>${esc(item.title)}</strong><p>${esc(item.body)}</p><small>${formatDate(item.published_at)}</small></div></article>`).join('');
  const recent = memberOnly ? '' : (data.recentActivities || []).map((item) => `<li><span class="activity-bullet">•</span><span><strong>${esc(item.action)} · ${esc(item.resource)}</strong><small>${formatDate(item.created_at, true)}</small></span></li>`).join('');
  const quick = (memberOnly ? [['horses', '♞'], ['events', '✦'], ['my-bookings', '◷']] : [['horses', '♞'], ['calendar', '◫'], ['bookings', '◷'], ['events', '✦'], ['inventory', '▤'], ['payments', '◆']]).filter(([route]) => route === 'my-bookings' ? can('member.bookings') : route === 'bookings' ? can('bookings.read') : route === 'calendar' ? can('calendar.view') : can(`${route}.read`)).map(([route, icon]) => `<button class="quick-action" type="button" data-action="route" data-route="${route}"><span>${icon}</span>${esc(t(route))}</button>`).join('');
  const memberMetrics = memberOnly ? '' : metric(t('pendingBookings'), data.pendingBookings, '◷');
  const memberHighlights = memberOnly
    ? `<section class="dashboard-bottom"><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('announcements'))}</h3></div><div class="announcement-list">${announcements || `<div class="empty-state">${esc(t('noRecords'))}</div>`}</div></div><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('quickActions'))}</h3></div><div class="quick-actions">${quick}</div></div></section>`
    : `<section class="dashboard-bottom"><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('announcements'))}</h3><button class="button button-ghost button-small" type="button" data-action="route" data-route="announcements">${esc(t('viewAll'))}</button></div><div class="announcement-list">${announcements || `<div class="empty-state">${esc(t('noRecords'))}</div>`}</div></div><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('recentActivity'))}</h3></div><ul class="activity-list">${recent || `<li class="empty-state">${esc(t('noRecords'))}</li>`}</ul></div><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('quickActions'))}</h3></div><div class="quick-actions">${quick}</div><div class="payment-summary"><span>${esc(t('paymentSummary'))}</span><strong>${Number(data.paymentTotals?.paid || 0).toFixed(2)} ${esc(t('currency'))}</strong><small>${esc(t('pending'))}: ${Number(data.paymentTotals?.pending || 0).toFixed(2)} ${esc(t('currency'))}</small></div></div></section>`;
  main.innerHTML = `
    <section class="dashboard-hero"><div><p class="eyebrow">${esc(greeting)}, ${esc(state.user.display_name.split(' ')[0])}</p><h2>${esc(t('overview'))}</h2><p>${esc(t('stableOverview'))}</p><div class="hero-actions"><button class="button button-primary button-small" type="button" data-action="route" data-route="horses">♞ ${esc(t('horses'))}</button><button class="button button-soft button-small" type="button" data-action="route" data-route="${memberOnly ? 'events' : 'calendar'}">${memberOnly ? '✦' : '◫'} ${esc(t(memberOnly ? 'events' : 'calendar'))}</button>${memberOnly ? `<button class="button button-soft button-small" type="button" data-action="route" data-route="my-bookings">◷ ${esc(t('my-bookings'))}</button>` : `<button class="button button-soft button-small" type="button" data-action="route" data-route="pages">▣ ${esc(t('pages'))}</button>`}</div></div><div class="hero-date">${new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-JO' : 'en-GB', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}<strong>${esc(t('brandName'))}</strong><small>EquiCare</small></div></section>
    ${low ? `<div class="alert-banner"><span>⚠</span><span><strong>${esc(t('lowStock'))}</strong> · ${low.replace(/<[^>]+>/g, '')}</span></div>` : ''}
    <div class="metric-grid">${metric(t('totalHorses'), data.horses, '♞')}${metric(t('totalStaff'), data.staff, '♜')}${metric(t('stallsAvailable'), data.stallsAvailable, '▦')}${metric(t('stallsOccupied'), data.stallsOccupied, '▦')}${metric(t('upcomingEvents'), data.upcomingEvents, '✦')}${metric(t('upcomingCompetitions'), data.upcomingCompetitions, '🏆')}${memberMetrics}</div>
    <section class="dashboard-showcase"><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('featuredHorses'))}</h3><button class="button button-ghost button-small" type="button" data-action="route" data-route="horses">${esc(t('viewAll'))}</button></div><div class="featured-horses">${featured || `<div class="empty-state">${esc(t('noRecords'))}</div>`}</div></div><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('stableLayout'))}</h3><button class="button button-ghost button-small" type="button" data-action="route" data-route="stalls">${esc(t('viewAll'))}</button></div><div class="stall-map">${stalls || `<div class="empty-state">${esc(t('noRecords'))}</div>`}</div></div></section>
    <div class="dashboard-columns"><section class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('upcoming'))}</h3><button class="button button-ghost button-small" type="button" data-action="route" data-route="calendar">${esc(t('viewAll'))}</button></div><ul class="activity-list">${upcoming || `<li class="empty-state">${esc(t('noUpcoming'))}</li>`}</ul></section>${isAdministrator ? `<section class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('lowStock'))}</h3><span>◌</span></div><ul class="alert-list">${low || `<li class="empty-state">${esc(t('noRecords'))}</li>`}</ul></section>` : ''}</div>
    ${memberHighlights}`;
}

async function renderPublicStable(main) {
  const data = await api('GET', '/api/public/stable');
  const horses = (data.horses || []).map((horse) => {
    const age = horse.birth_date ? calculateAge(horse.birth_date) : null;
    return `<article class="public-horse-card"><img src="${esc(horse.image_url || '/img/inan-cover.png')}" alt="${esc(horse.name)} — ${esc(horse.breed || 'Horse')}" ${horseImageFallback}><div class="public-card-content"><span class="eyebrow">${esc(horse.nationality || horse.breed || 'Equine')}</span><h3>${esc(horse.name)}</h3><p>${esc(horse.breed || 'Horse')} · ${esc(horse.achievements || horse.description || 'Carefully trained and cared for at Inan Equestrian Club.')}</p><div class="public-horse-facts"><span>${age == null || age < 0 ? 'Age not recorded' : `${age} years`}</span><span>${esc(horse.coat_color || 'Color not recorded')}</span><span>${esc(horse.gender || '—')}</span><span>Health · ${esc(horse.health_status || '—')}</span><span>${esc(horse.race_readiness || '—')}</span></div></div></article>`;
  }).join('');
  const trainers = (data.trainers || []).map((trainer) => `<article class="public-person-card"><div class="public-person-mark">${esc(initials(trainer.name))}</div><div><span class="eyebrow">${esc(trainer.job_title || 'Trainer')}</span><h3>${esc(trainer.name)}</h3><p>${esc(trainer.specialization || 'Horse training and rider development')}</p>${trainer.achievements ? `<small>${esc(trainer.achievements)}</small>` : ''}</div></article>`).join('');
  const events = (data.events || []).map((event) => `<article class="public-event-card"><span class="public-event-date">${esc(formatDate(event.start_at || event.event_date, true))}</span><h3>${esc(event.event_name)}</h3><p>${esc(event.event_type)} · ${esc(event.zone_name || 'Inan Equestrian Club')}</p></article>`).join('');
  const locations = (data.locations || []).map((location) => `<span class="public-location-chip">⌖ ${esc(location.zone_name)}</span>`).join('');
  main.innerHTML = `<section class="public-hero"><div class="public-hero-copy"><p class="eyebrow">WELCOME TO INAN</p><h2>Where horses, people and care come together.</h2><p>Discover our horses, meet the team and explore the everyday life of Inan Equestrian Club in Al-Karak.</p><div class="hero-actions"><button class="button button-primary" type="button" data-action="open-auth" data-page="register">Join the club</button><button class="button button-soft" type="button" data-action="open-auth" data-page="login">Member sign in</button></div></div><div class="public-hero-art"><span>INAN</span><strong>Equestrian<br>Club</strong><small>Al-Karak, Jordan</small></div></section>
    <div class="metric-grid public-metrics">${metric('Horses in care', data.overview?.horses || 0, '♞')}${metric('Expert trainers', data.overview?.trainers || 0, '♜')}${metric('Club locations', data.overview?.locations || 0, '⌖')}${metric('Available stalls', data.overview?.availableStalls || 0, '▦')}</div>
    <section class="public-section"><div class="section-heading"><div><p class="eyebrow">MEET THE HERD</p><h2 class="section-title">Our horses</h2></div><span>Updated ${esc(formatDate(data.generated_at, true))}</span></div><div class="public-horse-grid">${horses || '<p class="empty-state">Horse profiles will be featured here soon.</p>'}</div></section>
    <section class="public-section public-team-section"><div class="section-heading"><div><p class="eyebrow">KNOWLEDGE · PATIENCE · CARE</p><h2 class="section-title">Meet our trainers</h2></div></div><div class="public-team-grid">${trainers || '<p class="empty-state">Trainer profiles will be featured here soon.</p>'}</div></section>
    <section class="public-section"><div class="section-heading"><div><p class="eyebrow">ON THE CLUB CALENDAR</p><h2 class="section-title">Coming up at Inan</h2></div><span>Upcoming activities</span></div><div class="public-events-grid">${events || '<p class="empty-state">New activities will be announced soon.</p>'}</div></section>
    <section class="public-location-band"><div><p class="eyebrow">OUR HOME</p><h2>Room to learn, ride and thrive.</h2><p>Thoughtfully maintained barns and arenas support our horses and community every day.</p><div class="public-location-list">${locations}</div></div><div class="public-location-art">⌖<span>AL-KARAK<br>JORDAN</span></div></section>
    <section class="public-join-card"><div><p class="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Find your place at Inan.</h2><p>Create an account to request lessons, training and care appointments.</p></div><button class="button button-primary" type="button" data-action="open-auth" data-page="register">Create a member account ↗</button></section>`;
}

function localDateTimeValue(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

async function renderMemberBookings(main, page = 'my-bookings') {
  const [bookings, options] = await Promise.all([api('GET', '/api/my/bookings'), api('GET', '/api/my/bookings/options')]);
  const pagePlans = {
    'my-bookings': ['Single session', 'Individual training', 'Monthly owned-horse training'],
    'academy-bookings': ['EquiCare Youth Academy (12-18)'],
    'stall-bookings': ['Monthly horse boarding'],
  };
  const pageCopy = {
    'my-bookings': ['Horse & trainer bookings', 'Choose an Inan horse and instructor, or request a monthly training plan for your own horse.'],
    'academy-bookings': ['EquiCare Youth Academy', 'Apply for structured riding lessons for students aged 12 to 18, led by Inan academy trainers.'],
    'stall-bookings': ['Monthly horse boarding', 'Request a monthly boarding place for your horse in a barn with an available stall.'],
  }[page];
  const pageServices = (options.services || []).filter((service) => pagePlans[page].includes({
    'club-lesson': 'Single session',
    'individual-training': 'Individual training',
    'monthly-training': 'Monthly owned-horse training',
    'monthly-boarding': 'Monthly horse boarding',
    'youth-academy': 'EquiCare Youth Academy (12-18)',
  }[service.id]));
  const pageBookings = (bookings || []).filter((booking) => pagePlans[page].includes(booking.service_plan));
  const rates = Object.fromEntries((options.rates || []).map((rate) => [rate.service_code, Number(rate.fee)]));
  state.bookingRates = rates;
  state.bookingRatePeriods = Object.fromEntries((options.rates || []).map((rate) => [rate.service_code, rate.billing_period]));
  const horses = (options.horses || []).map((horse) => `<option value="${esc(horse.horse_id)}">${esc(horse.name)} · ${esc(horse.breed || '')}</option>`).join('');
  const trainers = (options.trainers || []).map((trainer) => `<option value="${esc(trainer.staff_id)}">${esc(trainer.name)}${trainer.specialization ? ` · ${esc(trainer.specialization)}` : ''}</option>`).join('');
  const trainerCards = (options.trainers || []).map((trainer) => `<article class="academy-trainer-card"><span class="public-person-mark">${esc(initials(trainer.name))}</span><div><strong>${esc(trainer.name)}</strong><small>${esc(trainer.specialization || 'Equestrian instruction')}</small>${trainer.achievements ? `<p>${esc(trainer.achievements)}</p>` : ''}</div></article>`).join('');
  const boardingLocations = (options.boarding_locations || []).map((location) => `<option value="${esc(location.location_id)}">${esc(location.zone_name)} · ${esc(location.available_stalls)} available stalls</option>`).join('');
  const services = pageServices.map((service) => {
    const fee = rates[service.id];
    const period = state.bookingRatePeriods[service.id] || 'per session';
    return `<option value="${esc(service.id)}">${esc(service.label)} · ${formatCurrency(fee)} ${esc(period)}</option>`;
  }).join('');
  const rows = pageBookings.map((booking) => {
    const horseName = booking.horse_name || (booking.rider_name ? `${booking.rider_name} · academy` : '—');
    const fee = booking.monthly_fee ?? booking.booking_fee;
    const feePeriod = booking.monthly_fee != null ? ' / month' : '';
    const payment = booking.payment_status ? statusPill(booking.payment_status) : '—';
    const canCancel = ['Pending', 'Confirmed'].includes(booking.booking_status) && new Date(booking.booking_datetime) > new Date();
    return `<tr><td><strong>${esc(booking.booking_code)}</strong></td><td>${esc(booking.service_plan || booking.booking_type)}${fee != null ? `<small class="table-secondary">${formatCurrency(fee)}${feePeriod}</small>` : ''}</td><td>${esc(horseName)}<small class="table-secondary">${esc(booking.breed || '')}</small></td><td>${esc(formatDate(booking.booking_datetime, true))}</td><td>${esc(booking.staff_name || 'Inan academy team')}</td><td>${statusPill(booking.booking_status)}<small class="table-secondary">Payment: ${payment}</small></td><td><button class="button button-soft button-small" type="button" data-action="booking-ticket" data-id="${esc(booking.booking_id)}">View details</button>${canCancel ? `<button class="button button-danger button-small" type="button" data-action="cancel-booking" data-id="${esc(booking.booking_id)}">Cancel</button>` : ''}</td></tr>`;
  }).join('');
  const minDate = localDateTimeValue(new Date(Date.now() + 60 * 60 * 1000));
  const maxDate = localDateTimeValue(new Date(Date.now() + 180 * 86400000));
  const planDescriptions = {
    'club-lesson': 'Learn riding on an Inan horse with one of our instructors.',
    'individual-training': 'Book a one-to-one session for a selected Inan horse.',
    'monthly-training': 'Bring your horse for a monthly training plan with an assigned trainer.',
    'monthly-boarding': 'Request monthly horse boarding in a barn with an available stall.',
    'youth-academy': 'Structured riding lessons for students aged 12 through 18, led by Inan academy trainers.',
  };
  const programCards = {
    'my-bookings': '<article class="booking-program-card"><span>♞</span><h3>Lessons & training</h3><p>Choose an Inan horse or request a monthly training plan for your own horse.</p><strong>See the fee before you submit</strong></article>',
    'academy-bookings': '<article class="booking-program-card"><span>✦</span><h3>EquiCare Youth Academy</h3><p>Structured riding education for ages 12–18, with dedicated instructors and club horses.</p><strong>Student age is checked when you apply</strong></article>',
    'stall-bookings': '<article class="booking-program-card"><span>▦</span><h3>Monthly boarding</h3><p>Request a place for your horse in a barn with an available stall.</p><strong>Monthly fee shown before you submit</strong></article>',
  }[page];
  const showTrainers = page !== 'stall-bookings';
  const defaultService = pageServices[0]?.id || '';
  const title = pageCopy[0];
  const copy = pageCopy[1];
  main.innerHTML = `${pageIntro(title, copy)}<section class="booking-program-grid">${programCards}</section>${showTrainers ? `<section class="academy-trainers panel panel-pad"><div class="section-heading"><div><p class="eyebrow">INAN EQUESTRIAN CLUB</p><h3 class="section-title">Academy trainers</h3></div><span>${(options.trainers || []).length} instructors</span></div><div class="academy-trainer-grid">${trainerCards || '<div class="empty-state">Academy instructors are being scheduled. Please contact Inan.</div>'}</div></section>` : ''}<section class="member-booking-layout"><section class="panel panel-pad member-booking-form"><div class="section-heading"><div><p class="eyebrow">INAN EQUESTRIAN CLUB</p><h3 class="section-title">Make a booking request</h3></div><span>Live availability checks</span></div><form id="memberBookingForm" class="stack-form"><label>Service or plan<select name="service_plan" id="bookingServicePlan" required>${services}</select></label><p class="booking-plan-description" id="bookingPlanDescription">${esc(planDescriptions[defaultService])}</p><div class="booking-form-section" data-booking-fields="clubHorse"><label>Choose an Inan horse<select name="horse_id"><option value="">Choose a horse</option>${horses}</select></label></div><div class="booking-form-section" data-booking-fields="ownHorse" hidden><h4>Your horse</h4><label>Horse name<input name="client_horse_name" maxlength="100"></label><label>Breed<input name="client_horse_breed" maxlength="100"></label><label>Gender<input name="client_horse_gender" maxlength="60" placeholder="For example: mare or gelding"></label><label>Date of birth (optional)<input name="client_horse_birth_date" type="date"></label><label>Care or training notes (optional)<textarea name="client_horse_notes" maxlength="1000"></textarea></label></div><div class="booking-form-section" data-booking-fields="boarding" hidden><label>Boarding barn<select name="location_id"><option value="">Choose a barn</option>${boardingLocations}</select></label><small>Only barns with an available stall are listed; the club confirms the exact stall.</small></div><div class="booking-form-section" data-booking-fields="academy" hidden><h4>Academy student</h4><label>Student name<input name="rider_name" maxlength="120"></label><label>Date of birth<input name="rider_birth_date" type="date"></label><label>Gender (optional)<input name="rider_gender" maxlength="80" placeholder="Optional"></label><label>Parent or guardian contact (required under 18)<input name="guardian_contact" maxlength="160" placeholder="Phone or email"></label><p class="academy-age-note">Applicants must be aged 12–18 on the date they apply.</p></div><div class="booking-form-section" data-booking-fields="trainer"><label>Inan trainer<select name="staff_id"><option value="">Choose a trainer</option>${trainers}</select></label></div><label>Preferred start date and time<input name="booking_datetime" type="datetime-local" min="${minDate}" max="${maxDate}" required></label><div class="booking-fee-note"><strong id="serviceFeeAmount"></strong><span>Suggested club pricing · payment is recorded as pending until accepted by the club.</span></div><p class="form-error" id="memberBookingError" role="alert"></p><button class="button button-primary" type="submit">Send booking request</button></form></section><section class="member-booking-note panel panel-pad"><span class="metric-icon">✦</span><h3>Clear fees and next steps</h3><p>${esc(copy)}</p><small>Pricing is an initial estimate set by the club and adjustable by an administrator. The team will confirm availability and arrangements.</small></section></section><section class="panel table-panel member-bookings-table"><div class="section-heading"><div><p class="eyebrow">YOUR ACCOUNT</p><h3 class="section-title">My requests</h3></div><span>${pageBookings.length} requests</span></div><div class="table-wrap"><table><thead><tr><th>Reference</th><th>Service / plan</th><th>Horse or student</th><th>Start</th><th>Trainer</th><th>Status / payment</th><th>Details</th></tr></thead><tbody>${rows || '<tr><td colspan="7"><div class="empty-state">Your requests will appear here.</div></td></tr>'}</tbody></table></div></section>`;
  updateBookingPlanFields();
}

async function renderBookingTicket(main, bookingId) {
  const data = await api('GET', `/api/my/bookings/${encodeURIComponent(bookingId)}/ticket`);
  const ticket = data.ticket;
  const monthly = ['Monthly owned-horse training', 'Monthly horse boarding', 'EquiCare Youth Academy (12-18)'].includes(ticket.service_plan);
  const horseInfo = ticket.horse_name ? `${ticket.horse_name}${ticket.breed ? ` · ${ticket.breed}` : ''}` : ['Training venue rental', 'Race venue rental'].includes(ticket.service_plan) ? 'Not applicable · venue booking' : 'Assigned by the academy';
  const studentInfo = ticket.rider_name ? `<div><small>Academy student</small><strong>${esc(ticket.rider_name)} · ${esc(formatDate(ticket.rider_birth_date))}${ticket.rider_gender ? ` · ${esc(ticket.rider_gender)}` : ''}</strong></div>` : '';
  const ownHorseInfo = ticket.client_horse_name ? `<div><small>Your horse</small><strong>${esc(ticket.client_horse_name)}${ticket.client_horse_gender ? ` · ${esc(ticket.client_horse_gender)}` : ''}${ticket.client_horse_birth_date ? ` · ${esc(formatDate(ticket.client_horse_birth_date))}` : ''}</strong></div>${ticket.client_horse_notes ? `<div><small>Horse care notes</small><strong>${esc(ticket.client_horse_notes)}</strong></div>` : ''}` : '';
  const fee = ticket.monthly_fee ?? ticket.booking_fee;
  const feeInfo = fee == null ? '' : `<div><small>${monthly ? 'Monthly fee' : 'Service fee'}</small><strong>${formatCurrency(fee)}${monthly ? ' / month' : ''} · ${esc(ticket.payment_status || 'Pending')}</strong></div>`;
  const ticketDescription = ticket.booking_status === 'Pending'
    ? 'Your request is awaiting review by the Inan team.'
    : 'Keep this confirmation for your visit or follow-up.';
  const ticketFooter = ticket.booking_status === 'Pending'
      ? 'The Inan team will review your request and contact you with the next steps.'
      : 'Arrive a little early and check in with the stable team. We look forward to seeing you.';
  main.innerHTML = `${pageIntro('Your booking details', ticketDescription, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="${esc(state.bookingReturnRoute || 'my-bookings')}">← ${esc(t(state.bookingReturnRoute || 'my-bookings'))}</button><button class="button button-primary button-small" type="button" data-action="print-ticket">Print ticket</button>`)}
    <article class="booking-ticket"><div class="ticket-brand"><div class="avatar">IC</div><div><p class="eyebrow">INAN · EQUICARE</p><strong>${esc(ticket.service_plan || ticket.booking_type)}</strong></div><span class="ticket-status">${statusPill(ticket.booking_status)}</span></div>
      <div class="ticket-code"><small>BOOKING REFERENCE</small><strong>${esc(ticket.booking_code)}</strong></div>
      <div class="ticket-details-grid"><div><small>Service / plan</small><strong>${esc(ticket.service_plan || ticket.booking_type)}</strong></div><div><small>Start date and time</small><strong>${esc(formatDate(ticket.booking_datetime, true))}</strong></div><div><small>Horse</small><strong>${esc(horseInfo)}</strong></div><div><small>Trainer</small><strong>${esc(ticket.staff_name || 'Assigned by the Inan team')}</strong></div><div><small>Location</small><strong>${esc(ticket.zone_name || 'Inan Equestrian Club')}</strong></div><div><small>Member</small><strong>${esc(ticket.member_name)}</strong></div>${studentInfo}${ownHorseInfo}${feeInfo}</div>
      ${ticket.guardian_contact ? `<div class="ticket-address"><small>PARENT / GUARDIAN CONTACT</small><p>${esc(ticket.guardian_contact)}</p></div>` : ''}${ticket.address ? `<div class="ticket-address"><small>LOCATION</small><p>${esc(ticket.address)}</p></div>` : ''}
      <footer>${ticketFooter}</footer>
    </article>`;
}

function updateBookingPlanFields() {
  const form = $('#memberBookingForm');
  if (!form) return;
  const plan = form.elements.service_plan.value;
  const horseGender = form.elements.client_horse_gender;
  if (horseGender) horseGender.placeholder = 'For example: mare or gelding';
  const groups = {
    clubHorse: ['club-lesson', 'individual-training'].includes(plan),
    ownHorse: ['monthly-training', 'monthly-boarding'].includes(plan),
    boarding: plan === 'monthly-boarding',
    academy: plan === 'youth-academy',
    trainer: ['club-lesson', 'individual-training', 'monthly-training', 'youth-academy'].includes(plan),
  };
  $$('[data-booking-fields]', form).forEach((group) => {
    const visible = groups[group.dataset.bookingFields];
    group.hidden = !visible;
    $$('input, select, textarea', group).forEach((input) => {
      input.required = visible && (
        ['client_horse_name', 'client_horse_breed', 'client_horse_gender'].includes(input.name)
        || ['horse_id', 'location_id', 'staff_id', 'rider_name', 'rider_birth_date'].includes(input.name)
      );
    });
  });
  const descriptions = {
    'club-lesson': 'Learn riding on an Inan horse with one of our instructors.',
    'individual-training': 'Book a one-to-one session for a selected Inan horse.',
    'monthly-training': 'Bring your horse for a monthly training plan with an assigned trainer.',
    'monthly-boarding': 'Request monthly horse boarding in a barn with an available stall.',
    'youth-academy': 'Structured riding lessons for students aged 12 through 18, led by Inan academy trainers.',
  };
  $('#bookingPlanDescription').textContent = descriptions[plan] || '';
  const period = state.bookingRatePeriods?.[plan] || 'per session';
  const fee = Number(state.bookingRates?.[plan] || 0).toFixed(2);
  const feeNode = $('#serviceFeeAmount');
  if (feeNode) feeNode.textContent = `${formatCurrency(fee)} ${period}`;
  const birthDate = form.elements.rider_birth_date?.value;
  const guardian = form.elements.guardian_contact;
  if (guardian) guardian.required = plan === 'youth-academy' && birthDate ? calculateAge(birthDate) < 18 : false;
}

async function renderEventBookings(main, kind) {
  const [options, registrations] = await Promise.all([
    api('GET', `/api/my/event-bookings/options?kind=${kind}`),
    api('GET', `/api/my/event-bookings?kind=${kind}`),
  ]);
  const events = options.events || [];
  const horses = options.horses || [];
  const eventOptions = events.map((item) => {
    const full = item.capacity && item.registered_count >= item.capacity;
    return `<option value="${esc(item.event_id)}"${full ? ' disabled' : ''}>${esc(item.event_name)} · ${esc(formatDate(item.start_at || item.event_date, true))} · ${formatCurrency(item.fee)}${full ? ' · Full' : ''}</option>`;
  }).join('');
  const horseOptions = horses.map((horse) => `<option value="${esc(horse.horse_id)}">${esc(horse.name)} · ${esc(horse.breed || '')}</option>`).join('');
  const rows = registrations.map((item) => {
    const canCancel = ['Registered', 'Waitlisted'].includes(item.registration_status)
      && new Date(String(item.event_start).replace(' ', 'T')) > new Date();
    return `<tr><td><strong>${esc(item.event_name)}</strong><small class="table-secondary">${esc(item.event_type)} · ${esc(item.zone_name || 'Inan Equestrian Club')}</small></td><td>${esc(formatDate(item.event_start, true))}</td><td>${esc(item.horse_name || item.rider_name || 'Member registration')}</td><td>${item.fee == null ? '—' : formatCurrency(item.fee)}</td><td>${statusPill(item.registration_status)}<small class="table-secondary">${esc(item.payment_status || 'No fee')}</small></td><td><button class="button button-soft button-small" type="button" data-action="event-ticket" data-id="${esc(item.registration_id)}">View ticket</button>${canCancel ? `<button class="button button-danger button-small" type="button" data-action="cancel-event-registration" data-id="${esc(item.registration_id)}">Cancel</button>` : ''}</td></tr>`;
  }).join('');
  const isRace = kind === 'race';
  const pageTitle = isRace ? 'Race entries' : 'Event registration';
  const copy = isRace
    ? 'Enter one of your own healthy, race-ready horses in an upcoming race. The entry fee is shown before registration.'
    : 'Reserve your place at upcoming club events. You may include one of your own horses where appropriate.';
  main.innerHTML = `${pageIntro(pageTitle, copy)}<section class="booking-program-grid"><article class="booking-program-card"><span>${isRace ? '🏁' : '✦'}</span><h3>${isRace ? 'Horse race entry' : 'Club events'}</h3><p>${isRace ? 'Choose a horse you own that is marked race ready and not under treatment.' : 'Select a scheduled event and register as a member, with an optional horse.'}</p><strong>Fees are recorded as pending; registration does not charge your card.</strong></article></section><section class="member-booking-layout"><section class="panel panel-pad member-booking-form"><div class="section-heading"><div><p class="eyebrow">INAN EQUESTRIAN CLUB</p><h3 class="section-title">Register ${isRace ? 'a horse' : 'for an event'}</h3></div><span>Live schedule</span></div><form id="eventRegistrationForm" class="stack-form" data-kind="${kind}"><label>${isRace ? 'Race' : 'Event'}<select name="event_id" required><option value="">Choose an upcoming ${isRace ? 'race' : 'event'}</option>${eventOptions}</select></label><div class="booking-form-section"><label>${isRace ? 'Race-ready horse' : 'Horse (optional)'}<select name="horse_id"${isRace ? ' required' : ''}><option value="">${isRace ? 'Choose your horse' : 'Register without a horse'}</option>${horseOptions}</select></label></div><p class="form-error" role="alert"></p><button class="button button-primary" type="submit" ${events.length ? '' : 'disabled'}>Register · fee shown above</button>${events.length ? `<small>Select an event to view its exact registration fee.</small>` : `<div class="empty-state">There are no upcoming ${isRace ? 'races' : 'events'} open for registration right now.</div>`}</form></section><section class="member-booking-note panel panel-pad"><span class="metric-icon">${isRace ? '🏁' : '✦'}</span><h3>Registration and payment</h3><p>Successful entries appear in your account as a ticket. Any entry fee is shown as pending until the club records payment.</p><small>Only horses linked to your member account can be entered in a race.</small></section></section><section class="panel table-panel member-bookings-table"><div class="section-heading"><div><p class="eyebrow">YOUR ACCOUNT</p><h3 class="section-title">Your ${isRace ? 'race entries' : 'event registrations'}</h3></div><span>${registrations.length} records</span></div><div class="table-wrap"><table><thead><tr><th>${isRace ? 'Race' : 'Event'}</th><th>Date</th><th>Horse / participant</th><th>Fee</th><th>Status / payment</th><th>Ticket</th></tr></thead><tbody>${rows || '<tr><td colspan="6"><div class="empty-state">Your registrations will appear here.</div></td></tr>'}</tbody></table></div></section>`;
}

async function renderVenueBookings(main) {
  const [options, bookings] = await Promise.all([
    api('GET', '/api/my/bookings/options'),
    api('GET', '/api/my/venue-bookings'),
  ]);
  const locations = (options.venue_locations || []).map((location) => `<option value="${esc(location.location_id)}">${esc(location.zone_name)}</option>`).join('');
  const rates = Object.fromEntries((options.rates || []).map((rate) => [rate.service_code, Number(rate.fee)]));
  state.venueRates = rates;
  const minDate = localDateTimeValue(new Date(Date.now() + 60 * 60 * 1000));
  const rows = bookings.map((booking) => {
    const canCancel = ['Pending', 'Confirmed'].includes(booking.booking_status) && new Date(booking.booking_datetime) > new Date();
    return `<tr><td><strong>${esc(booking.service_plan)}</strong><small class="table-secondary">${esc(booking.zone_name || '')}</small></td><td>${esc(formatDate(booking.booking_datetime, true))}</td><td>${booking.duration_min === 1440 ? '1 day' : `${Number(booking.duration_min) / 60} hours`}</td><td>${formatCurrency(booking.booking_fee)}</td><td>${statusPill(booking.booking_status)}<small class="table-secondary">${esc(booking.payment_status || 'Pending')}</small></td><td><button class="button button-soft button-small" type="button" data-action="booking-ticket" data-id="${esc(booking.booking_id)}">View ticket</button>${canCancel ? `<button class="button button-danger button-small" type="button" data-action="cancel-booking" data-id="${esc(booking.booking_id)}">Cancel</button>` : ''}</td></tr>`;
  }).join('');
  main.innerHTML = `${pageIntro('Venue rental', 'Request a club venue for a training session or reserve a location for a full-day race. Dates are checked against existing events and bookings.')}<section class="booking-program-grid"><article class="booking-program-card"><span>⌖</span><h3>Training · ${formatCurrency(rates['training-venue'])} / hour</h3><p>Book a venue for one to eight full hours.</p></article><article class="booking-program-card"><span>🏁</span><h3>Race day · ${formatCurrency(rates['race-venue'])} / day</h3><p>Reserve a venue for a full race day.</p></article></section><section class="member-booking-layout"><section class="panel panel-pad member-booking-form"><div class="section-heading"><h3 class="section-title">Request a venue</h3><span>Availability checked live</span></div><form id="venueBookingForm" class="stack-form"><label>Rental type<select name="kind" id="venueRentalKind"><option value="training">Training · hourly</option><option value="race">Race / event · full day</option></select></label><label>Venue<select name="location_id" required><option value="">Choose a venue</option>${locations}</select></label><label>Duration<select name="duration_min" id="venueDuration"><option value="60">1 hour</option><option value="120">2 hours</option><option value="180">3 hours</option><option value="240">4 hours</option><option value="300">5 hours</option><option value="360">6 hours</option><option value="420">7 hours</option><option value="480">8 hours</option></select></label><label>Start date and time<input name="booking_datetime" type="datetime-local" min="${minDate}" required></label><div class="booking-fee-note"><strong id="venueFee">${formatCurrency(rates['training-venue'])}</strong><span>Estimated rental fee · recorded as pending until confirmed by the club.</span></div><p class="form-error" role="alert"></p><button class="button button-primary" type="submit">Request venue rental</button></form></section><section class="member-booking-note panel panel-pad"><span class="metric-icon">⌖</span><h3>Private venue booking</h3><p>The stable checks availability against scheduled events and other rentals before accepting your request.</p><small>Initial rental prices are editable by the club administrator. Online payment is not processed.</small></section></section><section class="panel table-panel member-bookings-table"><div class="section-heading"><h3 class="section-title">Your venue requests</h3><span>${bookings.length} records</span></div><div class="table-wrap"><table><thead><tr><th>Service / location</th><th>Start</th><th>Duration</th><th>Fee</th><th>Status / payment</th><th>Details</th></tr></thead><tbody>${rows || '<tr><td colspan="6"><div class="empty-state">Your venue rentals will appear here.</div></td></tr>'}</tbody></table></div></section>`;
  updateVenueRentalFields();
}

function updateVenueRentalFields() {
  const form = $('#venueBookingForm');
  if (!form) return;
  const race = form.elements.kind.value === 'race';
  const duration = form.elements.duration_min;
  if (race) duration.value = '1440';
  else if (!duration.value || duration.value === '1440') duration.value = '60';
  duration.disabled = race;
  duration.required = !race;
  const fee = race
    ? Number(state.venueRates?.['race-venue'] || 0)
    : Number(state.venueRates?.['training-venue'] || 0) * (Number(duration.value) / 60);
  $('#venueFee').textContent = formatCurrency(fee);
}

async function renderEventTicket(main, registrationId) {
  const data = await api('GET', `/api/my/event-bookings/${encodeURIComponent(registrationId)}/ticket`);
  const ticket = data.ticket;
  const race = ['Race', 'Competition'].includes(ticket.event_type);
  const returnRoute = state.eventBookingReturnRoute || (race ? 'race-bookings' : 'event-bookings');
  main.innerHTML = `${pageIntro(race ? 'Race entry ticket' : 'Event registration ticket', `${ticket.event_name} · ${ticket.registration_status}`, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="${esc(returnRoute)}">← ${esc(t(returnRoute))}</button><button class="button button-primary button-small" type="button" data-action="print-ticket">Print ticket</button>`)}<article class="booking-ticket"><div class="ticket-brand"><div class="avatar">IC</div><div><p class="eyebrow">INAN · EQUICARE</p><strong>${esc(ticket.event_type)} entry</strong></div><span class="ticket-status">${statusPill(ticket.registration_status)}</span></div><div class="ticket-code"><small>REGISTRATION REFERENCE</small><strong>EVT-${esc(ticket.registration_id)}</strong></div><div class="ticket-details-grid"><div><small>Event</small><strong>${esc(ticket.event_name)}</strong></div><div><small>Date and time</small><strong>${esc(formatDate(ticket.event_start, true))}</strong></div><div><small>Horse</small><strong>${esc(ticket.horse_name ? `${ticket.horse_name} · ${ticket.breed || ''}` : 'Member entry')}</strong></div><div><small>Venue</small><strong>${esc(ticket.zone_name || 'Inan Equestrian Club')}</strong></div><div><small>Member</small><strong>${esc(ticket.member_name)}</strong></div><div><small>Fee / payment</small><strong>${ticket.fee == null ? 'No fee' : `${formatCurrency(ticket.fee)} · ${esc(ticket.payment_status || 'Pending')}`}</strong></div></div>${ticket.address ? `<div class="ticket-address"><small>LOCATION</small><p>${esc(ticket.address)}</p></div>` : ''}<footer>Please bring this ticket to the event. Fees are pending until recorded by the club.</footer></article>`;
}

function calculateAge(birthDate) {
  const birth = new Date(`${birthDate}T00:00:00Z`);
  if (Number.isNaN(birth.getTime())) return -1;
  const today = new Date();
  let age = today.getUTCFullYear() - birth.getUTCFullYear();
  if (today.getUTCMonth() < birth.getUTCMonth()
    || (today.getUTCMonth() === birth.getUTCMonth() && today.getUTCDate() < birth.getUTCDate())) age -= 1;
  return age;
}

async function renderGame(main) {
  if (!state.gameHerd) {
    const data = await api('GET', '/api/public/stable');
    state.gameHerd = (data.horses || []).filter((horse) => horse.name && horse.breed);
  }
  const herd = state.gameHerd;
  if (!herd.length) {
    main.innerHTML = `${pageIntro(t('game'), 'A quick breed quiz from the Inan herd.')}<section class="panel panel-pad empty-state">Horse profiles are needed before the game can begin.</section>`;
    return;
  }
  const complete = state.gameRound > 5;
  const horse = state.gameHorse || herd[(state.gameRound - 1) % herd.length];
  state.gameHorse = horse;
  const breeds = [...new Set(herd.map((item) => item.breed))];
  if (!state.gameChoices.length) {
    const distractors = breeds.filter((breed) => breed !== horse.breed).sort(() => Math.random() - 0.5).slice(0, 3);
    state.gameChoices = [...distractors, horse.breed].sort(() => Math.random() - 0.5);
  }
  const image = horse.image_url ? `<img src="${esc(horse.image_url)}" alt="${esc(horse.name)}" ${horseImageFallback}>` : '<span>♞</span>';
  const choices = state.gameChoices.map((breed) => {
    const result = state.gameAnswered && breed === horse.breed ? ' correct' : '';
    return `<button class="game-answer${result}" type="button" data-action="game-answer" data-breed="${esc(breed)}"${state.gameAnswered ? ' disabled' : ''}>${esc(breed)}</button>`;
  }).join('');
  main.innerHTML = `${pageIntro(t('game'), 'Test your knowledge of the Inan herd and its ten distinct breeds.')}<section class="horse-game panel"><div class="game-score"><span>ROUND ${Math.min(state.gameRound, 5)} / 5</span><strong>${state.gameScore} points</strong></div>${complete ? `<div class="game-result"><span class="game-horse-image">♞</span><h2>${state.gameScore >= 4 ? 'Excellent riding knowledge!' : 'Good practice!'}</h2><p>You scored ${state.gameScore} out of 5.</p><button class="button button-primary" type="button" data-action="game-restart">Play again</button></div>` : `<div class="game-question"><span class="game-horse-image">${image}</span><p class="eyebrow">BREED CHALLENGE</p><h2>What breed is <strong>${esc(horse.name)}</strong>?</h2><div class="game-answers">${choices}</div><p class="game-feedback" aria-live="polite">${state.gameAnswered ? `Correct answer: ${esc(horse.breed)}${state.gameLastCorrect ? ' · Well done!' : ''}` : 'Choose the breed that matches this horse.'}</p>${state.gameAnswered ? `<button class="button button-primary" type="button" data-action="game-next">${state.gameRound === 5 ? 'See score' : 'Next horse'} →</button>` : ''}</div>`}</section>`;
}

async function renderRestock(main) {
  const data = await api('GET', '/api/inventory/reorder-plan');
  const items = data.items || [];
  const rows = items.map((item) => `<tr class="${item.needs_restock ? 'restock-needed-row' : ''}"><td><strong>${esc(item.item_name)}</strong><small class="table-secondary">${esc(item.item_code || item.category)} · ${esc(item.unit || 'units')}</small></td><td>${esc(item.quantity_in_stock)}</td><td>${esc(item.reorder_level)}</td><td>${esc(item.usage_30d)}</td><td>${esc(item.outstanding_quantity)}</td><td>${esc(item.recommended_quantity)}</td><td>${item.needs_restock ? statusPill('Restock needed') : item.outstanding_quantity > 0 ? statusPill('On order') : statusPill('In stock')}</td></tr>`).join('');
  const openRequests = (data.requests || []).filter((request) => ['Requested', 'Ordered'].includes(request.status));
  const requestRows = openRequests.map((request) => `<tr><td>${esc(request.item_name)}</td><td>${esc(request.requested_quantity)} ${esc(request.unit || '')}</td><td>${statusPill(request.status)}</td><td>${esc(request.source)}</td><td>${esc(formatDate(request.created_at, true))}</td><td><button class="button button-primary button-small" type="button" data-action="receive-restock" data-id="${esc(request.restock_id)}">Mark received</button></td></tr>`).join('');
  const options = items.map((item) => `<option value="${esc(item.item_id)}">${esc(item.item_name)} · ${esc(item.quantity_in_stock)} ${esc(item.unit || 'in stock')}</option>`).join('');
  main.innerHTML = `${pageIntro('Inventory restock', 'Review low stock, request supplies manually, or let EquiCare calculate suggested order quantities.', `<button class="button button-primary" type="button" data-action="automatic-restock">Create automatic requests</button>`)}<div class="restock-summary-grid">${metric('Items needing attention', items.filter((item) => item.needs_restock).length, '⚠')}${metric('Open requests', openRequests.length, '↻')}${metric('Demand window', '30 days', '◷')}</div><section class="restock-layout"><section class="panel table-panel"><div class="section-heading"><div><p class="eyebrow">STOCK HEALTH</p><h3 class="section-title">Recommended quantities</h3></div><small>Estimate uses 30-day usage and a 14-day coverage target.</small></div><div class="table-wrap"><table><thead><tr><th>Item</th><th>In stock</th><th>Reorder at</th><th>Used · 30d</th><th>On order</th><th>Suggested</th><th>Condition</th></tr></thead><tbody>${rows || '<tr><td colspan="7"><div class="empty-state">No inventory items to review.</div></td></tr>'}</tbody></table></div></section><section class="panel panel-pad restock-manual"><p class="eyebrow">MANUAL REQUEST</p><h3 class="section-title">Request supplies</h3><form id="restockRequestForm" class="stack-form"><label>Inventory item<select name="item_id" required><option value="">Choose an item</option>${options}</select></label><label>Quantity<input name="quantity" type="number" min="1" step="1" required></label><label>Reference or note<input name="reference" maxlength="160" placeholder="Optional supplier or note"></label><p id="restockError" class="form-error" role="alert"></p><button class="button button-soft" type="submit">Create manual request</button></form></section></section><section class="panel table-panel restock-requests"><div class="section-heading"><div><p class="eyebrow">PURCHASE FOLLOW-UP</p><h3 class="section-title">Open restock requests</h3></div><span>${openRequests.length} open</span></div><div class="table-wrap"><table><thead><tr><th>Item</th><th>Quantity</th><th>Status</th><th>Source</th><th>Requested</th><th>Action</th></tr></thead><tbody>${requestRows || '<tr><td colspan="6"><div class="empty-state">No open restock requests.</div></td></tr>'}</tbody></table></div></section>`;
}

function renderPages(main) {
  const pageLinks = [['dashboard', '⌂'], ['calendar', '◫'], ['horses', '♞'], ['members', '♙'], ['staff', '♜'], ['stalls', '▦'], ['events', '✦'], ['inventory', '▤'], ['bookings', '◷'], ['locations', '⌖'], ['payments', '◆'], ['service-rates', '◆'], ['announcements', '✧']]
    .filter(([route]) => route === 'dashboard' || route === 'calendar' || can(`${route}.read`))
    .map(([route, icon]) => `<button class="page-link-card" type="button" data-action="route" data-route="${route}"><span>${icon}</span><strong>${esc(t(route))}</strong><small>${esc(t('openPage'))} ↗</small></button>`).join('');
  const entityDetails = [
    ['HORSE Entity - Attributes', '♞', [
      ['Horse_ID', 'A unique identifier for each horse.'],
      ['Name', 'The name of the horse.'],
      ['Birth_Date', 'The recorded date of birth of the horse.'],
      ['Breed', 'The genetic breed of the horse (e.g., Arabian, Thoroughbred).'],
      ['Gender', "The horse's sex (Male or Female)."],
    ]],
    ['Member Entity - Attributes', '♙', [
      ['Member_ID', 'Unique identifier for each member.'],
      ['Name', "Member's full name."],
      ['Gender', "Member's gender (Male or Female)."],
      ['Phone', 'Contact number.'],
      ['Join_Date', 'Date of membership registration.'],
      ['Membership_Type', 'Type of membership (e.g., Basic, Premium).'],
    ]],
    ['Staff Entity - Attributes', '♜', [
      ['Staff_ID', 'National ID number for the staff member.'],
      ['Name', 'Full name of the staff member.'],
      ['Phone', 'Contact number.'],
      ['Job_Title', 'The job position (e.g., Trainer, Veterinarian).'],
      ['Salary', 'The monthly salary.'],
      ['Hire_Date', 'The date the staff member started the job.'],
      ['Shift', 'The working shift period (e.g., Morning, Evening, Night).'],
    ]],
    ['Stall Entity - Attributes', '▦', [
      ['Stall_ID', 'A unique identifier representing both stall number and location (Primary Key).'],
      ['Status', 'Current status of the stall (e.g., Occupied, Available, Maintenance).'],
      ['Size', 'Size or classification of the stall space (e.g., Standard, Large).'],
    ]],
    ['Event Entity - Attributes', '✦', [
      ['Event_ID', 'Unique identifier for each event.'],
      ['Event_Name', 'The name of the event or competition.'],
      ['Event_Type', 'The type of event (e.g., Competition, Training, Workshop).'],
      ['Event_Date', 'The date of the event.'],
      ['Location', 'The venue or location of the event.'],
      ['Payment', 'The registration fee or payment required to participate in the event.'],
    ]],
    ['Inventory Entity - Attributes', '▤', [
      ['Item_Name', 'The name of the inventory item.'],
      ['Category', 'The category of the item (e.g., Feed, Equipment, Medical, Cleaning).'],
      ['Quantity_In_Stock', 'The current quantity available in stock.'],
      ['Reorder_Level', 'The minimum quantity that triggers a restock order.'],
    ]],
    ['Booking Entity - Attributes', '◷', [
      ['Booking_ID', 'A unique identifier for each booking.'],
      ['Booking_Type', 'The type of booking (e.g., Training, Veterinary, Grooming, Equipment, etc.).'],
      ['Booking_DateTime', 'The date and time of the booking.'],
      ['Booking_Status', 'The current status of the booking (e.g., Confirmed, Pending, Completed, Cancelled).'],
    ]],
    ['Location Entity - Attributes', '⌖', [
      ['Location_ID', 'Unique identifier for the location (Primary Key).'],
      ['Zone_Name', 'The name of the specific zone, area, or barn.'],
      ['Address', 'The detailed physical address or geographic description.'],
      ['Website', 'The official web link or online map related to the location.'],
    ]],
  ];
  const coreEntities = entityDetails.map(([entity, icon, attributes]) => {
    const rows = attributes.map(([name, description]) => `<tr><td><strong>${esc(name)}</strong></td><td>${esc(description)}</td></tr>`).join('');
    return `<article class="entity-definition"><header><span>${icon}</span><h3>${esc(entity)}</h3></header><div class="table-wrap"><table><thead><tr><th>Attribute Name</th><th>Description</th></tr></thead><tbody>${rows}</tbody></table></div></article>`;
  }).join('');
  const relationshipRows = [
    ['BOOKS', 'Ternary', 'MEMBER — HORSE — BOOKING', '1 : N : N', '—'],
    ['ASSIGNED_TO', 'Binary', 'HORSE — STALL', '1 : 1', '—'],
    ['LOCATED_IN', 'Binary', 'STALL — LOCATION', 'N : 1', '—'],
    ['HOSTED_AT', 'Binary', 'EVENT — LOCATION', 'N : 1', '—'],
    ['PARTICIPATES_IN', 'Binary', 'MEMBER — EVENT', 'M : N', '—'],
    ['MANAGES_INVENTORY', 'Binary', 'STAFF — INVENTORY', 'M : N', '—'],
    ['ENROLLS_IN', 'Binary', 'MEMBER — LOCATION', 'M : N', 'Join_Date'],
    ['WORKS_AT', 'Binary', 'STAFF — LOCATION', 'N : 1', 'Hire_Date'],
  ].map(([name, degree, entities, cardinality, attribute]) => `<tr><td><strong>${esc(name)}</strong></td><td>${esc(degree)}</td><td>${esc(entities)}</td><td>${esc(cardinality)}</td><td>${esc(attribute)}</td></tr>`).join('');
  const erdDiagram = `
    <div class="erd-board" aria-label="${esc(t('erdTitle'))}">
      <article class="erd-node erd-horse"><header>HORSE</header><div><b>🔑 Horse_ID</b><span>Name</span><span>Birth_Date</span><span>Breed · Gender</span><span class="derived">Age (Derived)</span></div></article>
      <article class="erd-node erd-member"><header>MEMBER</header><div><b>🔑 Member_ID</b><span>Name · Gender</span><span>Phone (Multi)</span><span>Membership_Type</span></div></article>
      <article class="erd-node erd-staff"><header>STAFF</header><div><b>🔑 Staff_ID</b><span>Name · Phone (Multi)</span><span>Job_Title · Salary</span><span>Shift · Hire_Date</span></div></article>
      <article class="erd-node erd-stall"><header>STALL</header><div><b>🔑 Stall_ID</b><span>Status</span><span>Size</span></div></article>
      <article class="erd-node erd-location"><header>LOCATION</header><div><b>🔑 Location_ID</b><span>Zone_Name</span><span>Address (Composite)</span><span>Website</span></div></article>
      <article class="erd-node erd-event"><header>EVENT</header><div><b>🔑 Event_ID</b><span>Event_Name · Type</span><span>Event_Date</span><span>Registration_Fee</span></div></article>
      <article class="erd-node erd-inventory"><header>INVENTORY</header><div><b>🔑 Item_ID</b><span>Item_Name · Category</span><span>Quantity_In_Stock</span><span>Reorder_Level</span></div></article>
      <article class="erd-node erd-booking"><header>BOOKING</header><div><b>🔑 Booking_ID</b><span>Booking_Type · Status</span><span>Booking_DueTime</span></div></article>
      <span class="erd-relation relation-books">BOOKS<br><small>1 : N : N</small></span>
      <span class="erd-relation relation-assigned">ASSIGNED_TO<br><small>1 : 1</small></span>
      <span class="erd-relation relation-located">LOCATED_IN<br><small>N : 1</small></span>
      <span class="erd-relation relation-hosted">HOSTED_AT<br><small>N : 1</small></span>
      <span class="erd-relation relation-participates">PARTICIPATES_IN<br><small>M : N</small></span>
      <span class="erd-relation relation-inventory">MANAGES_INVENTORY<br><small>M : N</small></span>
      <span class="erd-relation relation-enrolls">ENROLLS_IN<br><small>M : N · Join_Date</small></span>
      <span class="erd-relation relation-works">WORKS_AT<br><small>N : 1 · Hire_Date</small></span>
    </div>`;
  const sourceFiles = [
    ['html', 'HTML', 'public/index.html'],
    ['css', 'CSS', 'public/style.css'],
    ['javascript', 'JavaScript', 'public/app.js'],
    ['sql', 'SQL', 'Live SQLite database schema'],
    ['node', 'Node.js', 'server.js'],
  ].map(([key, language, filename]) => `<button class="code-proof source-file-card" type="button" data-action="source-file" data-file="${key}"><div class="code-proof-head"><span class="code-dot"></span><strong>${esc(language)}</strong><small>Open complete source ↗</small></div><div class="source-file-name">${esc(filename)}</div><div class="source-file-brand">INAN <span>·</span> EquiCare</div></button>`).join('');
  const bookingSteps = [
    [t('bookingStepOne'), '◷', 'حدد نوع الموعد: تدريب، درس، عناية، بيطري أو خدمة أخرى.'],
    [t('bookingStepTwo'), '♞', 'اربط الحجز بالحصان والعضو والموظف والموقع عند الحاجة.'],
    [t('bookingStepThree'), '✓', 'يفحص النظام المدة وتداخل الموارد ثم يحفظ الحالة والتكلفة.'],
    [t('bookingStepFour'), '↗', 'تابع الحجز من التقويم وسجل التغييرات وحدث حالته عند الإكمال.'],
  ].map(([title, icon, copy]) => `<div class="booking-step"><span>${icon}</span><div><strong>${esc(title)}</strong><p>${esc(copy)}</p></div></div>`).join('');
  main.innerHTML = `${pageIntro(t('pages'), t('pagesIntro'), `<button class="button button-primary button-small" type="button" data-action="route" data-route="dashboard">⌂ ${esc(t('dashboard'))}</button>`)}
    <section class="pages-hero panel"><div><p class="eyebrow">INAN EQUESTRIAN CLUB · EQUICARE</p><h2>${esc(t('architecture'))}</h2><p>${esc(t('trustCopy'))}</p></div><div class="pages-seal"><span>✦</span><strong>INAN</strong><small>EquiCare</small></div></section>
    <section class="pages-grid pages-grid-links"><div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(t('pageLinks'))}</h3><span>↗</span></div><div class="page-links">${pageLinks}</div></div><div class="panel panel-pad booking-guide"><div class="section-heading"><h3 class="section-title">${esc(t('bookingGuide'))}</h3><span>◷</span></div><p class="muted">${esc(t('bookingGuideCopy'))}</p><div class="booking-steps">${bookingSteps}</div></div></section>
    <section class="panel panel-pad trust-panel"><div class="trust-icon">✓</div><div><p class="eyebrow">${esc(t('security'))}</p><h3 class="section-title">${esc(t('trustTitle'))}</h3><p class="muted">${esc(t('trustCopy'))}</p></div><div class="trust-points"><span>✓ RBAC</span><span>✓ Audit log</span><span>✓ Conflict checks</span><span>✓ JOD reports</span></div></section>
    <section class="panel panel-pad erd-section"><div class="section-heading"><div><p class="eyebrow">ER DIAGRAM</p><h3 class="section-title">${esc(t('erdTitle'))}</h3><small>${esc(t('erdCopy'))}</small></div><span>8 entities · 8 relationships</span></div>${erdDiagram}<div class="erd-relationships"><div class="section-heading"><h3 class="section-title">${esc(t('relationshipsTitle'))}</h3><span>Binary · Ternary</span></div><div class="table-wrap"><table><thead><tr><th>Relationship</th><th>Degree</th><th>Participating entities</th><th>Cardinality</th><th>Attribute</th></tr></thead><tbody>${relationshipRows}</tbody></table></div></div></section>
    <section class="panel panel-pad entity-reference"><div class="section-heading"><div><p class="eyebrow">SOURCE / STRUCTURE</p><h3 class="section-title">${esc(t('schemaTable'))}</h3></div><span>8 entities</span></div><div class="entity-definition-grid">${coreEntities}</div></section>
    <section class="panel panel-pad"><div class="section-heading"><div><p class="eyebrow">INAN · EQUICARE</p><h3 class="section-title">Complete source code</h3><small>Each file opens in its own full page; nothing is abbreviated.</small></div><span>HTML · CSS · JavaScript · SQL · Node.js</span></div><div class="code-grid">${sourceFiles}</div></section>`;
}

async function renderSourceFile(main, file) {
  const data = await api('GET', `/api/source/${encodeURIComponent(file)}`);
  const lines = data.source.split('\n').length;
  main.innerHTML = `${pageIntro(`INAN · EquiCare / ${data.filename}`, `${lines.toLocaleString()} lines · complete source`, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="pages">← Complete source files</button>`)}<section class="source-page"><div class="source-page-toolbar"><span>INAN <i>·</i> EquiCare</span><strong>${esc(data.filename)}</strong><small>${lines.toLocaleString()} lines · full file</small></div><pre class="source-page-code"><code>${esc(data.source)}</code></pre></section>`;
}

function entityFieldLabel(field) { return human(field.k); }
function refLabel(route, value, field) { if (value == null || value === '') return '—'; const meta = ENT[route]; const row = (state.cache[route] || []).find((item) => String(item[meta.pk]) === String(value)); return row ? row[field.lab] : value; }
function displayCell(route, field, row) {
  const value = row[field.k];
  if (field.ref) return esc(refLabel(field.ref, value, field));
  if (field.k === 'status' || field.k === 'booking_status') return statusPill(value);
  if (field.k.endsWith('_date') || field.k.endsWith('_datetime') || field.k.endsWith('_at')) return esc(formatDate(value, field.k.endsWith('_datetime') || field.k.endsWith('_at')));
  if (field.k === 'payment') return `${esc(Number(value || 0).toFixed(2))} ${esc(t('currency'))}`;
  return esc(value == null || value === '' ? '—' : value);
}

function entityCell(route, field, row, pk) {
  const detail = { horses: ['name', 'horse-profile', 'horses'], members: ['name', 'member-profile', 'members'], staff: ['name', 'staff-profile', 'staff'], events: ['event_name', 'event-profile', 'events'], locations: ['zone_name', 'location-profile', 'locations'] }[route];
  if (detail && field.k === detail[0]) return `<a class="horse-link" href="/${detail[2]}/${esc(row[pk])}" data-detail-route="${detail[1]}" data-detail-id="${esc(row[pk])}">${esc(row[field.k])}</a>`;
  if (route === 'horses' && field.k === 'image_url') return row.image_url ? `<img class="horse-table-thumb" src="${esc(row.image_url)}" alt="${esc(row.name)}" ${horseImageFallback}>` : '—';
  return displayCell(route, field, row);
}

async function renderEntity(main, route) {
  const meta = ENT[route];
  const refs = meta.fields.filter((field) => field.ref && can(`${field.ref}.read`)).map((field) => field.ref);
  await Promise.all([load(route), ...refs.map((ref) => load(ref))]);
  const canWrite = can(`${route}.write`);
  const search = state.search;
  const rows = (state.cache[route] || []).filter((row) => !search || JSON.stringify(row).toLowerCase().includes(search.toLowerCase())).filter((row) => !state.statusFilter || row.status === state.statusFilter || row.booking_status === state.statusFilter);
  const statuses = [...new Set((state.cache[route] || []).map((row) => row.status || row.booking_status).filter(Boolean))];
  const add = `${canWrite ? `<button class="button button-primary" type="button" data-action="add-entity" data-route="${route}">${esc(t('add'))}</button>` : ''}${route === 'inventory' && can('inventory.restock') ? `<button class="button button-soft" type="button" data-action="route" data-route="restock">↻ Restock planning</button>` : ''}`;
  const filter = statuses.length ? `<select id="statusFilter" class="filter-select" aria-label="${esc(t('filter'))}"><option value="">${esc(t('allStatuses'))}</option>${statuses.map((status) => `<option value="${esc(status)}"${state.statusFilter === status ? ' selected' : ''}>${esc(status)}</option>`).join('')}</select>` : '';
  const headers = meta.fields.map((field) => `<th>${esc(entityFieldLabel(field))}</th>`).join('');
  const body = rows.length ? rows.map((row) => `<tr>${meta.fields.map((field) => `<td>${entityCell(route, field, row, meta.pk)}</td>`).join('')}<td class="actions-cell">${route === 'inventory' && canWrite ? `<button class="button button-soft button-small" type="button" data-action="inventory-movement" data-id="${esc(row[meta.pk])}">${esc(t('addMovement'))}</button>` : ''}${canWrite ? `<button class="button button-soft button-small" type="button" data-action="edit-entity" data-route="${route}" data-id="${esc(row[meta.pk])}">${esc(t('edit'))}</button><button class="button button-danger button-small" type="button" data-action="delete-entity" data-route="${route}" data-id="${esc(row[meta.pk])}">${esc(t('delete'))}</button>` : '—'}</td></tr>`).join('') : `<tr><td colspan="${meta.fields.length + 1}"><div class="empty-state">${esc(t('noRecords'))}</div></td></tr>`;
  const guidance = route === 'bookings' ? `<section class="booking-info panel panel-pad"><div class="booking-info-icon">◷</div><div><p class="eyebrow">${esc(t('bookingGuide'))}</p><h3 class="section-title">${esc(t('bookingRules'))}</h3><p class="muted">${esc(t('bookingRulesCopy'))}</p></div><button class="button button-soft button-small" type="button" data-action="route" data-route="calendar">${esc(t('calendar'))} ↗</button></section>` : '';
  main.innerHTML = `${pageIntro(t(route), `${rows.length} ${t('records')}`, add)}${guidance}<div class="toolbar"><div class="toolbar-start"><div class="search-field"><span>⌕</span><input id="tableSearch" type="search" value="${esc(search)}" placeholder="${esc(t('search'))}"></div>${filter}</div><div class="toolbar-end">${route === 'bookings' ? `<button class="button button-soft button-small" type="button" data-action="route" data-route="calendar">◷ ${esc(t('calendar'))}</button>` : ''}</div></div><section class="panel table-panel"><div class="table-wrap"><table><thead><tr>${headers}<th>${esc(t('actions'))}</th></tr></thead><tbody>${body}</tbody></table></div></section>`;
}

function fieldInput(field, value, refs = {}) {
  const fieldValue = value ?? field.value ?? '';
  const label = `${esc(entityFieldLabel(field))}${field.req ? ' <span class="required-mark">*</span>' : ''}`;
  const required = field.req ? ' required' : '';
  const disabled = field.createOnly && value ? ' disabled' : '';
  const full = field.full ? ' full' : '';
  if (field.type === 'checkbox') return `<label class="check-field${full}"><input name="${esc(field.k)}" type="checkbox" value="1"${fieldValue ? ' checked' : ''}><span>${label}</span></label>`;
  if (field.type === 'image') return `<label class="image-upload-field${full}">${label}<span class="image-upload-preview">${fieldValue ? `<img src="${esc(fieldValue)}" alt="Current horse photo" ${horseImageFallback}>` : 'Choose a photo for this horse'}</span><input name="horse_image" type="file" accept="image/png,image/jpeg,image/webp"><small>PNG, JPEG or WebP · max 2 MB</small></label>`;
  if (field.ref) { const meta = ENT[field.ref]; const rows = state.cache[field.ref] || []; return `<label class="${full}">${label}<select name="${esc(field.k)}"${required}${disabled}><option value="">${esc(t('select'))}</option>${rows.map((row) => `<option value="${esc(row[meta.pk])}"${String(row[meta.pk]) === String(fieldValue) ? ' selected' : ''}>${esc(row[field.lab])}</option>`).join('')}</select></label>`; }
  if (field.opts) return `<label class="${full}">${label}<select name="${esc(field.k)}"${required}${disabled}><option value="">${esc(t('select'))}</option>${field.opts.map((option) => `<option value="${esc(option)}"${String(option) === String(fieldValue) ? ' selected' : ''}>${esc(option)}</option>`).join('')}</select></label>`;
  const type = field.type || 'text'; const extra = field.min != null ? ` min="${field.min}"` : ''; const max = field.max != null ? ` max="${field.max}"` : ''; const step = field.step ? ` step="${field.step}"` : '';
  return `<label class="${full}">${label}${type === 'textarea' ? `<textarea name="${esc(field.k)}"${required}${disabled}>${esc(fieldValue)}</textarea>` : `<input name="${esc(field.k)}" type="${type}" value="${esc(type === 'datetime-local' || type === 'date' ? inputValue(fieldValue) : fieldValue)}"${required}${disabled}${extra}${max}${step}>`}</label>`;
}

function openDialog(title, fields, values, kind, extra = {}) {
  const form = $('#dialogForm');
  form.dataset.kind = kind;
  Object.entries(extra).forEach(([key, value]) => { form.dataset[key] = value ?? ''; });
  form.innerHTML = `<div class="modal-head"><h2>${esc(title)}</h2><button class="icon-button" type="button" data-action="close-dialog" aria-label="${esc(t('close'))}">×</button></div><div class="modal-body"><div class="form-grid">${fields.map((field) => fieldInput(field, values?.[field.k])).join('')}</div><div class="modal-actions"><button class="button button-ghost" type="button" data-action="close-dialog">${esc(t('cancel'))}</button><button class="button button-primary" type="submit">${esc(t('save'))}</button></div></div>`;
  $('#dialog').showModal();
}

async function openEntityDialog(route, idValue = '') {
  const meta = ENT[route]; const row = idValue ? (state.cache[route] || []).find((item) => String(item[meta.pk]) === String(idValue)) : null;
  await Promise.all(meta.fields.filter((field) => field.ref).map((field) => load(field.ref)));
  openDialog(`${idValue ? t('edit') : t('add')} · ${t(route)}`, meta.fields, row || {}, 'entity', { route, id: idValue });
}

async function openSupportDialog(kind, horseId) {
  const meta = SUPPORT[kind];
  if (meta.fields.some((field) => field.ref)) await Promise.all(meta.fields.filter((field) => field.ref).map((field) => load(field.ref)));
  openDialog(`${esc(t('addRecord'))} · ${t(meta.title)}`, meta.fields, {}, 'support', { kind, horseId });
}

function openDocumentDialog(horseId) {
  const fields = [{ k: 'title', req: true }, { k: 'document_type', req: true }, { k: 'file_url', req: true, type: 'url' }, { k: 'access_scope', opts: ['Private', 'Staff', 'Administrator'], req: true }];
  openDialog(t('addDocument'), fields, {}, 'document', { horseId });
}

async function openCalendarDialog() { await Promise.all(['horses', 'members', 'staff', 'locations'].map(load)); openDialog(t('createSchedule'), ENT['calendar-entries'].fields, {}, 'entity', { route: 'calendar-entries', id: '' }); }

async function openInventoryMovementDialog(itemId) {
  const item = (state.cache.inventory || []).find((row) => String(row.item_id) === String(itemId));
  const fields = [{ k: 'transaction_type', opts: ['IN', 'OUT', 'ADJUSTMENT'], req: true }, { k: 'quantity', type: 'number', min: 1, step: 1, req: true }, { k: 'reference', type: 'textarea', full: true }];
  openDialog(`${t('stockMovement')} · ${item?.item_name || ''}`, fields, {}, 'inventory-movement', { itemId });
}

async function openCompetitionDialog(horseId) {
  await load('events');
  const fields = [{ k: 'event_id', ref: 'events', lab: 'event_name', req: true }, { k: 'result' }, { k: 'ranking', type: 'number', min: 1, step: 1 }, { k: 'score', type: 'number', step: '0.01' }];
  openDialog(`${t('addRecord')} · ${t('competitions')}`, fields, {}, 'competition', { horseId });
}

async function openParticipantDialog(eventId) {
  await Promise.all(['members', 'horses'].map(load));
  const fields = [{ k: 'member_id', ref: 'members', lab: 'name' }, { k: 'horse_id', ref: 'horses', lab: 'name' }, { k: 'rider_name' }, { k: 'registration_status', opts: ['Registered', 'Waitlisted', 'Cancelled', 'Completed'], req: true }];
  openDialog(`${t('participants')} · ${eventId}`, fields, {}, 'participant', { eventId });
}

async function openResultDialog(eventId) {
  await Promise.all(['members', 'horses'].map(load));
  const fields = [{ k: 'member_id', ref: 'members', lab: 'name' }, { k: 'horse_id', ref: 'horses', lab: 'name' }, { k: 'result' }, { k: 'ranking', type: 'number', min: 1, step: 1 }, { k: 'score', type: 'number', step: '0.01' }, { k: 'is_official', type: 'checkbox' }, { k: 'notes', type: 'textarea', full: true }];
  openDialog(`${t('results')} · ${eventId}`, fields, {}, 'result', { eventId });
}

async function openUserDialog(idValue = '') {
  const [users, roles] = await Promise.all([load('users', true), api('GET', '/api/roles')]);
  const user = idValue ? users.find((item) => String(item.user_id) === String(idValue)) : {};
  const fields = [{ k: 'username', req: !idValue }, { k: 'display_name', req: true }, { k: 'email', type: 'email' }, { k: 'password', req: !idValue, type: 'password' }, { k: 'role', opts: roles.map((role) => role.name), req: true }, { k: 'is_active', type: 'checkbox' }];
  openDialog(`${idValue ? t('edit') : t('add')} · ${t('users')}`, fields, { ...user, password: '', role: user.roles?.split(',')[0] || 'Viewer' }, 'user', { id: idValue });
}

function closeDialog() { if ($('#dialog').open) $('#dialog').close(); }

function readHorseImage(file) {
  if (!file) return Promise.resolve(null);
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return Promise.reject(new Error('Choose a PNG, JPEG or WebP image'));
  if (file.size > 2 * 1024 * 1024) return Promise.reject(new Error('Horse images must be 2 MB or smaller'));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('The selected horse image could not be read'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

async function handleDialogSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget; const kind = form.dataset.kind; const body = Object.fromEntries(new FormData(form));
  delete body.horse_image;
  $$('input[type="checkbox"]', form).forEach((checkbox) => { body[checkbox.name] = checkbox.checked ? true : false; });
  try {
    if (kind === 'entity') {
      const route = form.dataset.route; const idValue = form.dataset.id;
      const image = await readHorseImage(form.elements.horse_image?.files?.[0]);
      if (image) body.image_url = image;
      if (idValue) await api('PUT', `/api/${route}/${encodeURIComponent(idValue)}`, body); else await api('POST', `/api/${route}`, body);
      clearCache(route, 'horses', 'stalls'); closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'support') {
      await api('POST', `/api/horses/${encodeURIComponent(form.dataset.horseId)}/${form.dataset.kind}`, body);
      closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'document') {
      await api('POST', `/api/horses/${encodeURIComponent(form.dataset.horseId)}/documents`, body);
      closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'competition') {
      await api('POST', `/api/horses/${encodeURIComponent(form.dataset.horseId)}/competitions`, body);
      closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'participant') {
      await api('POST', `/api/events/${encodeURIComponent(form.dataset.eventId)}/participants`, body);
      closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'result') {
      await api('POST', `/api/events/${encodeURIComponent(form.dataset.eventId)}/results`, body);
      closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'user') {
      const idValue = form.dataset.id;
      if (idValue) await api('PUT', `/api/users/${encodeURIComponent(idValue)}`, body); else await api('POST', '/api/users', body);
      clearCache('users'); closeDialog(); toast(t('saved')); await render();
    } else if (kind === 'inventory-movement') {
      await api('POST', `/api/inventory/${encodeURIComponent(form.dataset.itemId)}/transactions`, body);
      clearCache('inventory'); closeDialog(); toast(t('saved')); await render();
    }
  } catch (error) { toast(error.message, true); }
}

async function renderRaces(main) {
  if (state.racesTimer) window.clearInterval(state.racesTimer);
  let data = await api('GET', '/api/races');
  let lastRefresh = Date.now();
  let refreshing = false;
  const renderCards = () => {
    const now = new Date();
    const cards = (data.races || []).map((race) => {
      const start = new Date(String(race.start_at || race.event_date).replace(' ', 'T'));
      const end = new Date(String(race.end_at || race.event_date).replace(' ', 'T'));
      let liveStatus = race.live_status || race.status;
      if (race.status !== 'Cancelled') {
        if (now >= end) liveStatus = 'Completed';
        else if (now >= start) liveStatus = 'Live';
        else liveStatus = 'Upcoming';
      }
      const distance = Math.max(0, start.getTime() - now.getTime());
      const days = Math.floor(distance / 86400000);
      const hours = Math.floor((distance % 86400000) / 3600000);
      const minutes = Math.floor((distance % 3600000) / 60000);
      const seconds = Math.floor((distance % 60000) / 1000);
      const countdown = liveStatus === 'Upcoming'
        ? `<div class="race-countdown"><span>${days}<small>Days</small></span><span>${hours}<small>Hrs</small></span><span>${minutes}<small>Min</small></span><span>${seconds}<small>Sec</small></span></div>`
        : `<div class="race-live-status ${String(liveStatus).toLowerCase()}">${esc(liveStatus)}</div>`;
      const entries = (race.participants || []).slice(0, 6).map((entry) => `<li>${entry.horse_id ? `<button class="race-horse-link" type="button" data-horse-link="${esc(entry.horse_id)}">${esc(entry.horse_name || 'Open entry')}</button>` : `<span>${esc(entry.horse_name || 'Open entry')}</span>`}<small>${esc(entry.rider_name || entry.member_name || 'TBA')}</small></li>`).join('');
      const register = can('member.bookings') ? `<button class="button button-primary button-small" type="button" data-action="route" data-route="race-bookings">Enter your horse →</button>` : '';
      return `<article class="race-card"><div class="race-card-head"><div><span class="race-kind">${esc(race.event_type)} · ${esc(race.event_code || '')}</span><h2>${esc(race.event_name)}</h2></div><span class="race-status ${String(liveStatus).toLowerCase()}">${esc(liveStatus)}</span></div><div class="race-details"><div><small>Start</small><strong>${esc(formatDate(race.start_at || race.event_date, true))}</strong></div><div><small>Venue</small><strong>${esc(race.zone_name || 'Outdoor Jumping Arena')}</strong></div><div><small>Entry</small><strong>${formatCurrency(race.entry_fee ?? race.payment)}</strong></div></div>${countdown}<div class="race-entries"><div class="section-heading"><h3>Race Entries</h3><small>${(race.participants || []).length} registered</small></div><ul>${entries || '<li><span>Entries open</span><small>Use race registration to enter</small></li>'}</ul></div>${register}<button class="button button-soft button-small" type="button" data-action="route" data-route="events">View event details →</button></article>`;
    }).join('');
    const schedules = (data.horse_schedules || []).map((schedule) => {
      const start = new Date(String(schedule.race_at).replace(' ', 'T'));
      const end = new Date(start.getTime() + Number(schedule.duration_min || 15) * 60000);
      let status = schedule.live_status || schedule.status;
      if (status !== 'Cancelled') {
        if (now >= end) status = 'Completed';
        else if (now >= start) status = 'Live';
        else status = 'Upcoming';
      }
      const remaining = Math.max(0, start.getTime() - now.getTime());
      const countdownText = status === 'Upcoming'
        ? `${Math.floor(remaining / 86400000)}d ${String(Math.floor(remaining / 3600000) % 24).padStart(2, '0')}h ${String(Math.floor(remaining / 60000) % 60).padStart(2, '0')}m ${String(Math.floor(remaining / 1000) % 60).padStart(2, '0')}s`
        : status;
      const image = schedule.image_url ? `<img src="${esc(schedule.image_url)}" alt="${esc(schedule.horse_name)}" ${horseImageFallback}>` : '<span aria-hidden="true">♞</span>';
      return `<tr><td><button class="horse-race-link" type="button" data-horse-link="${esc(schedule.horse_id)}">${image}<span><strong>${esc(schedule.horse_name)}</strong><small>${esc(schedule.horse_code)} · ${esc(schedule.breed || 'Horse')}</small></span></button></td><td>${esc(schedule.event_name)}</td><td>${esc(formatDate(schedule.race_at, true))}<small class="race-venue">${esc(schedule.zone_name || 'Arena')}</small></td><td class="race-schedule-countdown">${esc(countdownText)}</td><td><span class="race-status ${String(status).toLowerCase()}">${esc(status)}</span></td></tr>`;
    }).join('');
    main.querySelector('#raceCards').innerHTML = `${cards || `<div class="panel empty-state">No races are scheduled.</div>`}<section class="panel table-panel race-schedule-panel"><div class="section-heading"><div><h2 class="section-title">Race appointments by horse</h2><p class="muted">Individual start times are linked to each horse and scheduled race.</p></div><span class="race-clock"><span class="status-dot"></span> Auto-updating</span></div><div class="table-wrap"><table><thead><tr><th>Horse</th><th>Race</th><th>Appointment</th><th>Time remaining</th><th>Status</th></tr></thead><tbody>${schedules || '<tr><td colspan="5"><div class="empty-state">No horse race appointments are scheduled.</div></td></tr>'}</tbody></table></div></section>`;
  };
  main.innerHTML = `${pageIntro(t('races'), 'Live race calendar and countdowns for Inan Equestrian Club.', `<span class="race-clock"><span class="status-dot"></span> Live schedule</span>`)}<section id="raceCards" class="race-grid"><div class="loading">${esc(t('loading'))}</div></section>`;
  renderCards();
  state.racesTimer = window.setInterval(() => {
    renderCards();
    if (Date.now() - lastRefresh < 30000 || refreshing || $('#dialog')?.open) return;
    refreshing = true;
    api('GET', '/api/races').then((latest) => {
      data = latest;
      lastRefresh = Date.now();
      renderCards();
    }).catch((error) => toast(error.message, true)).finally(() => { refreshing = false; });
  }, 1000);
}

async function renderCalendar(main) {
  const range = calendarRange(state.calendarView, state.calendarDate); const data = await api('GET', `/api/calendar?view=${state.calendarView}&start=${encodeURIComponent(range.start)}&end=${encodeURIComponent(range.end)}`); const items = data.items || [];
  const label = calendarLabel(state.calendarView, state.calendarDate);
  const viewButtons = ['month', 'week', 'day', 'list'].map((view) => `<button type="button" class="${state.calendarView === view ? 'active' : ''}" data-calendar-view="${view}">${esc(t(view))}</button>`).join('');
  const manage = can('calendar-entries.write') || can('calendar.manage') ? `<button class="button button-primary button-small" type="button" data-action="add-calendar">+ ${esc(t('createSchedule'))}</button>` : '';
  main.innerHTML = `${pageIntro(t('calendar'), `${items.length} ${t('records')}`, manage)}<div class="toolbar calendar-toolbar"><div class="calendar-nav"><button class="button button-ghost button-small" type="button" data-calendar-nav="prev">←</button><button class="button button-soft button-small" type="button" data-calendar-today>${esc(t('today'))}</button><button class="button button-ghost button-small" type="button" data-calendar-nav="next">→</button><strong>${esc(label)}</strong></div><div class="view-toggle">${viewButtons}</div></div>${state.calendarView === 'month' ? calendarMonth(items) : state.calendarView === 'list' ? calendarList(items) : calendarSchedule(items)}`;
}

function calendarRange(view, date) { const d = new Date(date); let start; let end; if (view === 'day') { start = new Date(d.getFullYear(), d.getMonth(), d.getDate()); end = new Date(start); end.setDate(end.getDate() + 1); } else if (view === 'week') { start = new Date(d); start.setDate(d.getDate() - d.getDay()); start.setHours(0, 0, 0, 0); end = new Date(start); end.setDate(end.getDate() + 7); } else { start = new Date(d.getFullYear(), d.getMonth(), 1); end = new Date(d.getFullYear(), d.getMonth() + 1, 1); } return { start: `${dayKey(start)}T00:00`, end: `${dayKey(end)}T23:59` }; }
function calendarLabel(view, date) { const options = view === 'day' ? { dateStyle: 'full' } : view === 'week' ? { month: 'long', day: 'numeric', year: 'numeric' } : { month: 'long', year: 'numeric' }; return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-JO' : 'en-GB', options).format(date); }
function itemsOnDay(items, key) { return items.filter((item) => String(item.start).replace(' ', 'T').slice(0, 10) === key); }
function calendarItem(item) { return `<button class="calendar-event ${esc(item.kind)}" type="button" data-action="calendar-item" data-kind="${esc(item.kind)}" data-id="${esc(item.id)}" title="${esc(item.title)}">${esc(item.title)}</button>`; }
function calendarMonth(items) { const first = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth(), 1); const start = new Date(first); start.setDate(1 - first.getDay()); const weekdays = Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-JO' : 'en-GB', { weekday: 'short' }).format(new Date(2024, 0, 7 + index))); let cells = weekdays.map((day) => `<div class="calendar-weekday">${esc(day)}</div>`).join(''); for (let index = 0; index < 42; index += 1) { const day = new Date(start); day.setDate(start.getDate() + index); const key = dayKey(day); const inMonth = day.getMonth() === state.calendarDate.getMonth(); cells += `<div class="calendar-day${inMonth ? '' : ' muted-day'}"><span class="day-number${key === dayKey(new Date()) ? ' today' : ''}">${day.getDate()}</span>${itemsOnDay(items, key).slice(0, 4).map(calendarItem).join('')}${itemsOnDay(items, key).length > 4 ? `<small>+${itemsOnDay(items, key).length - 4}</small>` : ''}</div>`; } return `<section class="panel table-panel"><div class="calendar-grid">${cells}</div></section>`; }
function calendarList(items) { return `<section class="calendar-list">${items.length ? items.map((item) => `<div class="calendar-list-row"><time>${esc(formatDate(item.start, true))}</time><div><strong>${esc(item.title)}</strong><small>${esc(item.type || item.kind)} · ${esc(item.status || '')}</small></div>${statusPill(item.status)}</div>`).join('') : `<div class="panel empty-state">${esc(t('noRecords'))}</div>`}</section>`; }
function calendarSchedule(items) { const days = state.calendarView === 'day' ? [new Date(state.calendarDate)] : Array.from({ length: 7 }, (_, index) => { const d = new Date(state.calendarDate); d.setDate(d.getDate() - d.getDay() + index); return d; }); return `<section class="calendar-list">${days.map((day) => { const list = itemsOnDay(items, dayKey(day)); return `<div class="panel panel-pad"><div class="section-heading"><h3 class="section-title">${esc(new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-JO' : 'en-GB', { weekday: 'long', month: 'short', day: 'numeric' }).format(day))}</h3><small>${list.length} ${esc(t('records'))}</small></div>${calendarList(list).replace('<section class="calendar-list">', '').replace('</section>', '')}</div>`; }).join('')}</section>`; }

async function renderHorseProfile(main, horseId) {
  const profile = await api('GET', `/api/horses/${encodeURIComponent(horseId)}/profile`); const horse = profile.horse; const primary = profile.photos?.[0]; const imageUrl = primary?.file_url || horse.image_url; const photo = imageUrl ? `<img class="horse-photo-avatar" src="${esc(imageUrl)}" alt="${esc(horse.name)}" ${horseImageFallback}>` : '<div class="horse-photo-avatar horse-photo-placeholder">♞</div>';
  const historyButton = can('horses.history') ? `<button class="button button-soft button-small" type="button" data-action="add-photo">＋ ${esc(t('addPhoto'))}</button>` : '';
  const timeline = (items, dateField, titleField, bodyFields = []) => items?.length ? `<div class="timeline">${items.map((item) => `<div class="timeline-item"><time>${esc(formatDate(item[dateField], true))}</time><div><strong>${esc(item[titleField] || '')}</strong>${bodyFields.map((field) => item[field] ? `<p>${esc(item[field])}</p>` : '').join('')}</div></div>`).join('')}</div>` : `<div class="empty-state">${esc(t('noHistory'))}</div>`;
  const documentPanel = `<section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('documents'))}</h3>${can('documents.write') ? `<button class="button button-ghost button-small" type="button" data-action="add-document">+ ${esc(t('addDocument'))}</button>` : ''}</div>${profile.documents?.length ? `<div class="document-list">${profile.documents.map((item) => `<a class="document-item" href="${esc(item.file_url)}" target="_blank" rel="noopener"><strong>${esc(item.title)}</strong><small>${esc(item.document_type)} · ${esc(item.access_scope)}</small></a>`).join('')}</div>` : `<div class="empty-state">${esc(t('noHistory'))}</div>`}</section>`;
  const horseAge = horse.birth_date ? calculateAge(horse.birth_date) : -1;
  const age = horseAge < 0 ? '—' : `${horseAge} years`;
  main.innerHTML = `<div class="page-intro"><div><button class="button button-ghost button-small" type="button" data-action="route" data-route="horses">← ${esc(t('backToHorses'))}</button></div></div><section class="horse-profile-head">${photo}<div><p>${esc(horse.breed || t('horseProfile'))} · ${esc(horse.nationality || '—')} · ${esc(horse.gender || '—')}</p><h2>${esc(horse.name)}</h2><p>${esc(horse.horse_code || '')} · ${esc(horse.status || '')} · ${esc(horse.owner_name || 'No owner assigned')}</p></div><div>${historyButton}</div><div class="horse-info-grid"><div class="horse-info-item"><small>Age</small><strong>${esc(age)}</strong></div><div class="horse-info-item"><small>Coat Color</small><strong>${esc(horse.coat_color || '—')}</strong></div><div class="horse-info-item"><small>Health Status</small><strong>${esc(horse.health_status || 'Excellent')}</strong></div><div class="horse-info-item"><small>Race Readiness</small><strong>${esc(horse.race_readiness || 'Training')}</strong></div><div class="horse-info-item"><small>${esc(human('stall_id'))}</small><strong>${esc(horse.stall_id || '—')}</strong></div><div class="horse-info-item"><small>Achievements</small><strong>${esc(horse.achievements || 'Building competition record')}</strong></div></div></section><div class="profile-grid"><div><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('photographs'))}</h3>${can('horses.history') ? `<button class="button button-ghost button-small" type="button" data-action="add-photo">+ ${esc(t('addPhoto'))}</button>` : ''}</div>  <div class="photo-strip">${profile.photos?.length ? profile.photos.map((item) => '<figure class="photo-card"><img src="' + esc(item.file_url) + '" alt="' + esc(item.caption || horse.name) + '" ' + horseImageFallback + '><figcaption>' + esc(item.caption || '') + '</figcaption></figure>').join('') : `<div class="empty-state">${esc(t('noHistory'))}</div>`}</div></section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('medical'))}</h3>${can('horses.history') ? `<button class="button button-ghost button-small" type="button" data-action="add-support" data-kind="medical">+ ${esc(t('addRecord'))}</button>` : ''}</div>${timeline(profile.medical, 'visit_date', 'record_type', ['diagnosis', 'treatment', 'notes'])}</section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('care'))}</h3>${can('horses.history') ? `<button class="button button-ghost button-small" type="button" data-action="add-support" data-kind="care">+ ${esc(t('addRecord'))}</button>` : ''}</div>${timeline(profile.care, 'performed_at', 'care_type', ['notes'])}</section></div><div><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('training'))}</h3>${can('horses.history') ? `<button class="button button-ghost button-small" type="button" data-action="add-support" data-kind="training">+ ${esc(t('addRecord'))}</button>` : ''}</div>${timeline(profile.training, 'training_date', 'training_type', ['progress_notes'])}</section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('horseBookings'))}</h3></div>${profile.bookings?.length ? `<div class="timeline">${profile.bookings.slice(0, 8).map((item) => `<div class="timeline-item"><time>${esc(formatDate(item.booking_datetime, true))}</time><div><strong>${esc(item.booking_type)}</strong><p>${statusPill(item.booking_status)}</p></div></div>`).join('')}</div>` : `<div class="empty-state">${esc(t('noHistory'))}</div>`}</section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('competitions'))}</h3>${can('horses.history') ? `<button class="button button-ghost button-small" type="button" data-action="add-competition">+ ${esc(t('addRecord'))}</button>` : ''}</div>${profile.competitions?.length ? `<div class="timeline">${profile.competitions.map((item) => `<div class="timeline-item"><time>${esc(formatDate(item.event_date))}</time><div><strong>${esc(item.event_name)}</strong><p>${esc(item.result || '—')}${item.ranking ? ` · #${esc(item.ranking)}` : ''}</p></div></div>`).join('')}</div>` : `<div class="empty-state">${esc(t('noHistory'))}</div>`}</section></div></div>`;
}

function profileTable(headers, rows, empty = t('noRecords')) {
  return rows?.length ? `<div class="table-wrap"><table><thead><tr>${headers.map((header) => `<th>${esc(header)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>` : `<div class="empty-state">${esc(empty)}</div>`;
}

async function appendHorseDocuments(main, horseId) {
  const profile = await api('GET', `/api/horses/${encodeURIComponent(horseId)}/profile`);
  const panel = `<section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('documents'))}</h3>${can('documents.write') ? `<button class="button button-ghost button-small" type="button" data-action="add-document">+ ${esc(t('addDocument'))}</button>` : ''}</div>${profile.documents?.length ? `<div class="document-list">${profile.documents.map((item) => `<a class="document-item" href="${esc(item.file_url)}" target="_blank" rel="noopener"><strong>${esc(item.title)}</strong><small>${esc(item.document_type)} · ${esc(item.access_scope)}</small></a>`).join('')}</div>` : `<div class="empty-state">${esc(t('noHistory'))}</div>`}</section>`;
  main.insertAdjacentHTML('beforeend', panel);
}

async function renderMemberProfile(main, memberId) {
  const data = await api('GET', `/api/members/${encodeURIComponent(memberId)}/profile`);
  const member = data.member;
  main.innerHTML = `${pageIntro(t('memberProfile'), `${esc(member.name)} · ${esc(member.membership_type || '—')}`, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="members">← ${esc(t('members'))}</button>`)}<section class="profile-summary"><div class="profile-avatar">${initials(member.name)}</div><div><p class="eyebrow">${esc(member.status || 'Active')}</p><h2>${esc(member.name)}</h2><p>${esc(member.phone || '—')} · ${esc(formatDate(member.join_date))}</p></div></section><div class="profile-grid"><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('bookings'))}</h3></div>${profileTable([t('f_booking_type'), t('f_booking_datetime'), t('horses'), t('f_booking_status')], (data.bookings || []).map((item) => `<tr><td>${esc(item.booking_type)}</td><td>${esc(formatDate(item.booking_datetime, true))}</td><td>${esc(item.horse_name || '—')}</td><td>${statusPill(item.booking_status)}</td></tr>`))}</section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('paymentSummary'))}</h3></div>${profileTable([t('f_amount'), t('f_payment_date'), t('f_payment_method'), t('f_payment_status')], (data.payments || []).map((item) => `<tr><td>${esc(Number(item.amount || 0).toFixed(2))} ${esc(item.currency || t('currency'))}</td><td>${esc(formatDate(item.payment_date))}</td><td>${esc(item.payment_method)}</td><td>${statusPill(item.payment_status)}</td></tr>`))}</section></div><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('recentActivity'))}</h3></div>${profileTable([t('f_entry_type'), t('f_description'), t('f_visit_date')], (data.activities || []).map((item) => `<tr><td>${esc(item.activity_type)}</td><td>${esc(item.description || '—')}</td><td>${esc(formatDate(item.activity_date))}</td></tr>`))}</section>`;
}

async function renderStaffProfile(main, staffId) {
  const data = await api('GET', `/api/staff/${encodeURIComponent(staffId)}/profile`);
  const staff = data.staff;
  main.innerHTML = `${pageIntro(t('staffProfile'), `${esc(staff.name)} · ${esc(staff.job_title || '—')}`, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="staff">← ${esc(t('staff'))}</button>`)}<section class="profile-summary"><div class="profile-avatar">${initials(staff.name)}</div><div><p class="eyebrow">${esc(staff.status || 'Active')} · ${esc(staff.attendance_status || 'Present')}</p><h2>${esc(staff.name)}</h2><p>${esc(staff.job_title || '—')} · ${esc(staff.specialization || 'Stable operations')} · ${esc(staff.shift || '—')}</p></div></section><div class="horse-info-grid staff-info-grid"><div class="horse-info-item"><small>Hire Date</small><strong>${esc(formatDate(staff.hire_date))}</strong></div><div class="horse-info-item"><small>Next Leave</small><strong>${esc(formatDate(staff.next_leave))}</strong></div><div class="horse-info-item"><small>Attendance</small><strong>${esc(staff.attendance_status || 'Present')}</strong></div><div class="horse-info-item"><small>Specialization</small><strong>${esc(staff.specialization || '—')}</strong></div></div><section class="panel panel-pad staff-achievement-panel"><div class="section-heading"><h3 class="section-title">Career highlights</h3></div><p class="muted">${esc(staff.achievements || 'Add approved career highlights to this staff profile.')}</p></section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('bookings'))}</h3></div>${profileTable([t('f_booking_type'), t('f_booking_datetime'), t('horses'), t('f_location_id'), t('f_booking_status')], (data.bookings || []).map((item) => `<tr><td>${esc(item.booking_type)}</td><td>${esc(formatDate(item.booking_datetime, true))}</td><td>${esc(item.horse_name || '—')}</td><td>${esc(item.zone_name || '—')}</td><td>${statusPill(item.booking_status)}</td></tr>`))}</section>`;
}

async function renderEventProfile(main, eventId) {
  const data = await api('GET', `/api/events/${encodeURIComponent(eventId)}/profile`);
  const event = data.event;
  const memberOnly = (state.user.roles || []).includes('Member') && !(state.user.roles || []).includes('Administrator');
  const officialResults = (data.results || []).map((item) => `<tr><td>${esc(item.horse_name || '—')}</td><td>${esc(item.member_name || '—')}</td><td>${esc(item.result || '—')}</td><td>${esc(item.ranking || '—')}</td><td>${item.is_official ? statusPill(t('official')) : statusPill(t('notOfficial'))}</td></tr>`);
  const privateSections = memberOnly ? '' : `<div class="profile-grid"><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('participants'))}</h3></div>${profileTable([t('members'), t('horses'), t('f_rider_name'), t('f_registration_status')], (data.participants || []).map((item) => `<tr><td>${esc(item.member_name || '—')}</td><td>${esc(item.horse_name || '—')}</td><td>${esc(item.rider_name || '—')}</td><td>${statusPill(item.registration_status)}</td></tr>`))}</section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('results'))}</h3></div>${profileTable([t('horses'), t('members'), t('f_result'), t('f_ranking'), t('official')], officialResults)}</section></div><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('payments'))}</h3></div>${profileTable([t('f_amount'), t('f_payment_date'), t('f_payment_method'), t('f_payment_status')], (data.payments || []).map((item) => `<tr><td>${esc(Number(item.amount || 0).toFixed(2))} ${esc(item.currency || t('currency'))}</td><td>${esc(formatDate(item.payment_date))}</td><td>${esc(item.payment_method)}</td><td>${statusPill(item.payment_status)}</td></tr>`))}</section>`;
  main.innerHTML = `${pageIntro(t('eventProfile'), `${esc(event.event_name)} · ${esc(event.event_type)}`, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="events">← ${esc(t('events'))}</button>`)}<section class="event-detail-hero"><div><p class="eyebrow">${esc(event.event_type)}</p><h2>${esc(event.event_name)}</h2><p>${esc(event.description || t('noProfile'))}</p></div><div>${statusPill(event.status)}<strong>${esc(formatDate(event.event_date, true))}</strong><small>${esc(event.zone_name || '—')}</small></div></section>${privateSections}`;
}

function appendEventManagementActions(main, eventId) {
  if (!can('competition.manage')) return;
  const hero = $('.event-detail-hero', main);
  if (hero) hero.insertAdjacentHTML('beforeend', `<div class="event-management-actions"><button class="button button-soft button-small" type="button" data-action="add-participant" data-event-id="${esc(eventId)}">+ ${esc(t('participants'))}</button><button class="button button-soft button-small" type="button" data-action="add-result" data-event-id="${esc(eventId)}">+ ${esc(t('results'))}</button></div>`);
}

async function renderLocationProfile(main, locationId) {
  const data = await api('GET', `/api/locations/${encodeURIComponent(locationId)}/profile`);
  const location = data.location;
  const map = location.map_url ? `<a class="button button-soft button-small" href="${esc(location.map_url)}" target="_blank" rel="noopener">${esc(t('openProfile'))}</a>` : '';
  main.innerHTML = `${pageIntro(t('locationProfile'), `${esc(location.zone_name)} · ${esc(location.address || '—')}`, `<button class="button button-ghost button-small" type="button" data-action="route" data-route="locations">← ${esc(t('locations'))}</button>`)}<section class="location-detail"><div class="location-glyph">⌖</div><div><h2>${esc(location.zone_name)}</h2><p>${esc(location.description || t('noProfile'))}</p><small>${esc(location.address || '—')} · ${esc(location.website || '—')}</small></div>${map}</section><div class="profile-grid"><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('events'))}</h3></div>${profileTable([t('f_event_name'), t('f_event_type'), t('f_event_date'), t('f_status')], (data.events || []).map((item) => `<tr><td>${esc(item.event_name)}</td><td>${esc(item.event_type)}</td><td>${esc(formatDate(item.event_date, true))}</td><td>${statusPill(item.status)}</td></tr>`))}</section><section class="panel panel-pad profile-section"><div class="section-heading"><h3 class="section-title">${esc(t('stalls'))}</h3></div>${profileTable([t('f_stall_id'), t('f_size'), t('f_status')], (data.stalls || []).map((item) => `<tr><td>${esc(item.stall_id)}</td><td>${esc(item.size)}</td><td>${statusPill(item.status)}</td></tr>`))}</section></div>`;
}

async function renderUsers(main) {
  const users = await load('users', true); const matrix = await api('GET', '/api/role-permissions'); const rows = users.map((user) => `<tr><td><span class="table-primary">${esc(user.username)}</span><span class="table-secondary">${esc(user.email || '')}</span></td><td>${esc(user.display_name)}</td><td>${esc(user.roles || '—')}</td><td>${user.is_active ? statusPill('Active') : statusPill('Cancelled')}</td><td class="actions-cell"><button class="button button-soft button-small" type="button" data-action="edit-user" data-id="${esc(user.user_id)}">${esc(t('edit'))}</button></td></tr>`).join('');
  const permissionCards = matrix.roles.map((role) => { const linked = new Set(matrix.links.filter((link) => link.role_id === role.role_id).map((link) => link.permission_id)); return `<article class="role-card" data-role-card data-role-id="${esc(role.role_id)}"><div class="section-heading"><div><h3 class="section-title">${esc(role.name)}</h3><small>${esc(role.description || '')}</small></div><button class="button button-primary button-small" type="button" data-action="save-role-permissions">${esc(t('savePermissions'))}</button></div><div class="permission-list">${matrix.permissions.map((permission) => `<label class="check-field"><input type="checkbox" data-permission-code value="${esc(permission.permission_id)}"${linked.has(permission.permission_id) ? ' checked' : ''}><span>${esc(permission.code)}</span></label>`).join('')}</div></article>`; }).join('');
  main.innerHTML = `${pageIntro(t('users'), `${users.length} ${t('records')}`, `<button class="button button-primary" type="button" data-action="add-user">${esc(t('add'))}</button>`)}<section class="panel table-panel"><div class="table-wrap"><table><thead><tr><th>${esc(t('username'))}</th><th>${esc(t('f_display_name'))}</th><th>${esc(t('f_role'))}</th><th>${esc(t('f_is_active'))}</th><th>${esc(t('actions'))}</th></tr></thead><tbody>${rows || `<tr><td colspan="5"><div class="empty-state">${esc(t('noRecords'))}</div></td></tr>`}</tbody></table></div></section><section class="permission-panel"><div class="section-heading"><h3 class="section-title">${esc(t('permissionMatrix'))}</h3><small>${matrix.permissions.length} ${esc(t('records'))}</small></div><div class="role-grid">${permissionCards}</div></section>`;
}

function handleMainClick(event) {
  const target = event.target.closest('[data-action], [data-route], [data-horse-link], [data-detail-route]'); if (!target) return;
  if (target.dataset.horseLink) { event.preventDefault(); navigate('horse-profile', target.dataset.horseLink); return; }
  if (target.dataset.detailRoute) { event.preventDefault(); navigate(target.dataset.detailRoute, target.dataset.detailId); return; }
  if (target.dataset.action === 'route') { navigate(target.dataset.route); return; }
  const action = target.dataset.action;
  if (action === 'source-file') return navigate('source-file', target.dataset.file);
  if (action === 'open-auth') return openAuthPage(target.dataset.page || 'login');
  if (action === 'booking-ticket') { state.bookingReturnRoute = state.route; return navigate('booking-ticket', target.dataset.id); }
  if (action === 'event-ticket') { state.eventBookingReturnRoute = state.route; return navigate('event-ticket', target.dataset.id); }
  if (action === 'cancel-booking') {
    if (!window.confirm('Cancel this booking and its pending fee?')) return;
    return api('POST', `/api/my/bookings/${encodeURIComponent(target.dataset.id)}/cancel`, {}).then(() => {
      clearCache('my/bookings', 'my/venue-bookings');
      toast('Booking cancelled');
      render();
    }).catch((error) => toast(error.message, true));
  }
  if (action === 'cancel-event-registration') {
    if (!window.confirm('Cancel this event registration and its pending fee?')) return;
    return api('POST', `/api/my/event-bookings/${encodeURIComponent(target.dataset.id)}/cancel`, {}).then(() => {
      clearCache('my/event-bookings');
      toast('Registration cancelled');
      render();
    }).catch((error) => toast(error.message, true));
  }
  if (action === 'game-answer') {
    if (state.gameAnswered) return;
    state.gameAnswered = true;
    state.gameLastCorrect = target.dataset.breed === state.gameHorse?.breed;
    if (state.gameLastCorrect) state.gameScore += 1;
    return render();
  }
  if (action === 'game-next') {
    state.gameRound += 1;
    state.gameHorse = null;
    state.gameChoices = [];
    state.gameAnswered = false;
    return render();
  }
  if (action === 'game-restart') {
    state.gameRound = 1;
    state.gameScore = 0;
    state.gameHorse = null;
    state.gameChoices = [];
    state.gameAnswered = false;
    return render();
  }
  if (action === 'print-ticket') return window.print();
  if (action === 'automatic-restock') {
    if (!window.confirm('Create requests for all items with a positive suggested quantity?')) return;
    return api('POST', '/api/inventory/restock-requests/automatic', {}).then((result) => {
      clearCache('inventory');
      toast(`${result.created} automatic restock request${result.created === 1 ? '' : 's'} created`);
      render();
    }).catch((error) => toast(error.message, true));
  }
  if (action === 'receive-restock') {
    if (!window.confirm('Mark this delivery as received and add its quantity to stock?')) return;
    return api('POST', `/api/inventory/restock-requests/${encodeURIComponent(target.dataset.id)}/receive`, {}).then(() => {
      clearCache('inventory');
      toast('Delivery received and stock updated');
      render();
    }).catch((error) => toast(error.message, true));
  }
  if (action === 'add-entity') return openEntityDialog(target.dataset.route);
  if (action === 'edit-entity') return openEntityDialog(target.dataset.route, target.dataset.id);
  if (action === 'delete-entity') { if (!window.confirm(t('confirmDelete'))) return; api('DELETE', `/api/${target.dataset.route}/${encodeURIComponent(target.dataset.id)}`).then(() => { clearCache(target.dataset.route); toast(t('deleted')); render(); }).catch((error) => toast(error.message, true)); return; }
  if (action === 'add-calendar') return openCalendarDialog();
  if (action === 'add-photo') return openSupportDialog('photos', state.profileId);
  if (action === 'add-document') return openDocumentDialog(state.profileId);
  if (action === 'add-support') return openSupportDialog(target.dataset.kind, state.profileId);
  if (action === 'add-competition') return openCompetitionDialog(state.profileId);
  if (action === 'add-participant') return openParticipantDialog(target.dataset.eventId);
  if (action === 'add-result') return openResultDialog(target.dataset.eventId);
  if (action === 'inventory-movement') return openInventoryMovementDialog(target.dataset.id);
  if (action === 'add-user') return openUserDialog();
  if (action === 'edit-user') return openUserDialog(target.dataset.id);
  if (action === 'save-role-permissions') {
    const card = target.closest('[data-role-card]');
    const permissions = $$('[data-permission-code]:checked', card).map((input) => Number(input.value));
    return api('PUT', `/api/roles/${encodeURIComponent(card.dataset.roleId)}/permissions`, { permissions }).then(() => toast(t('permissionsSaved'))).catch((error) => toast(error.message, true));
  }
  if (action === 'close-dialog') return closeDialog();
  if (action === 'calendar-item' && target.dataset.kind === 'booking') return navigate('bookings');
  if (action === 'calendar-item' && target.dataset.kind === 'event') return navigate('events');
}

async function handleMainSubmit(event) {
  const form = event.target;
  if (!['memberBookingForm', 'restockRequestForm', 'eventRegistrationForm', 'venueBookingForm'].includes(form.id)) return;
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(form));
  const errorNode = form.querySelector('.form-error');
  if (errorNode) errorNode.textContent = '';
  try {
    if (form.id === 'memberBookingForm') {
      state.bookingReturnRoute = state.route;
      const result = await api('POST', '/api/my/bookings', payload);
      clearCache('my/bookings');
      const pendingMessage = payload.service_plan === 'youth-academy'
        ? 'Academy application received; the Inan team will review it and follow up'
        : 'Request received; Inan will confirm availability and monthly pricing';
      toast(result.booking_status === 'Pending' ? pendingMessage : 'Your booking is confirmed');
      navigate('booking-ticket', result.id);
    } else if (form.id === 'eventRegistrationForm') {
      payload.kind = form.dataset.kind;
      state.eventBookingReturnRoute = state.route;
      const result = await api('POST', '/api/my/event-bookings', payload);
      clearCache('my/event-bookings');
      toast(`Registration received · ${formatCurrency(result.fee)} pending`);
      navigate('event-ticket', result.id);
    } else if (form.id === 'venueBookingForm') {
      payload.duration_min = form.elements.kind.value === 'race' ? 1440 : Number(form.elements.duration_min.value);
      const result = await api('POST', '/api/my/venue-bookings', payload);
      clearCache('my/venue-bookings', 'my/bookings');
      toast(`Venue request received · ${formatCurrency(result.fee)} pending`);
      render();
    } else {
      await api('POST', '/api/inventory/restock-requests', payload);
      clearCache('inventory');
      toast('Restock request created');
      render();
    }
  } catch (error) {
    if (errorNode) errorNode.textContent = error.message;
    else toast(error.message, true);
  }
}

function handleMainInput(event) {
  if (event.target.id === 'tableSearch') { state.search = event.target.value; renderEntity($('#main'), state.route); }
  if (event.target.id === 'statusFilter') { state.statusFilter = event.target.value; renderEntity($('#main'), state.route); }
  if (event.target.name === 'service_plan' || event.target.name === 'rider_birth_date') updateBookingPlanFields();
  if (event.target.name === 'kind' || event.target.name === 'duration_min') updateVenueRentalFields();
  if (event.target.name === 'horse_image' && event.target.files?.[0]) {
    const preview = $('.image-upload-preview', event.target.closest('label'));
    if (preview) {
      const reader = new FileReader();
      reader.onload = () => { preview.innerHTML = `<img src="${esc(String(reader.result))}" alt="Selected horse photo">`; };
      reader.readAsDataURL(event.target.files[0]);
    }
  }
  if (event.target.name === 'event_id') {
    const form = event.target.form;
    const feeText = event.target.selectedOptions[0]?.textContent.match(/([\d.]+)\s*(?:JOD|د\.أ)/);
    const button = $('button[type="submit"]', form);
    if (button && feeText) button.textContent = `Register · ${formatCurrency(feeText[1])}`;
  }
  if (event.target.name === 'kind' && event.target.form?.id === 'eventRegistrationForm') {
    event.target.form.dataset.kind = event.target.value;
  }
}
function calendarShift(amount) { const date = new Date(state.calendarDate); if (state.calendarView === 'month') date.setMonth(date.getMonth() + amount); else if (state.calendarView === 'week') date.setDate(date.getDate() + amount * 7); else date.setDate(date.getDate() + amount); state.calendarDate = date; render(); }

document.addEventListener('DOMContentLoaded', async () => {
  startIntro();
  routeFromLocation(); applyLanguage();
  $('#languageButton').addEventListener('click', () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('anan-lang', state.lang); applyLanguage(); render(); });
  $('#authDialogClose').addEventListener('click', leaveAuthForClub);
  $$('[data-auth-close]').forEach((button) => button.addEventListener('click', leaveAuthForClub));
  $$('[data-route="about"]', $('#authDialog')).forEach((button) => button.addEventListener('click', leaveAuthForClub));
  $('#authDialog').addEventListener('cancel', (event) => event.preventDefault());
  $('#authLanguage').addEventListener('click', () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('anan-lang', state.lang); applyLanguage(); });
  $('#switchToSignup').addEventListener('click', () => openAuthPage('register'));
  $('#switchToLogin').addEventListener('click', () => openAuthPage('login'));
  $('#publicLoginButton').addEventListener('click', () => openAuthPage('login'));
  $('#publicRegisterButton').addEventListener('click', () => openAuthPage('register'));
  $('#loginForm').addEventListener('submit', async (event) => { event.preventDefault(); const form = new FormData(event.currentTarget); $('#loginError').textContent = ''; try { const result = await api('POST', '/api/auth/login', Object.fromEntries(form)); showApp(result.user); } catch (error) { $('#loginError').textContent = error.message; } });
  $('#registerForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    $('#registerError').textContent = '';
    try {
      const result = await api('POST', '/api/auth/register', Object.fromEntries(form));
      showApp(result.user);
      toast('Your account is ready');
    } catch (error) { $('#registerError').textContent = error.message; }
  });
  api('GET', '/api/auth/config').then((config) => {
    $('#googleLogin').hidden = !config.googleEnabled;
    $('#googleUnavailable').hidden = Boolean(config.googleEnabled);
  }).catch((error) => {
    $('#googleLogin').hidden = true;
    $('#googleUnavailable').hidden = false;
    console.error('Unable to load Google sign-in configuration:', error);
  });
  const googleAuthError = new URLSearchParams(window.location.search).get('authError') === 'google';
  if (googleAuthError) window.history.replaceState({}, '', window.location.pathname);
  $('#globalSearch').addEventListener('input', (event) => { clearTimeout(state.globalSearchTimer); state.globalSearchTimer = setTimeout(() => globalSearch(event.target.value), 180); });
  $('#globalSearchResults').addEventListener('click', (event) => { const result = event.target.closest('[data-search-url]'); if (!result) return; $('#globalSearch').value = ''; $('#globalSearchResults').hidden = true; openSearchResult(result.dataset.searchUrl); });
  document.addEventListener('click', (event) => { if (!event.target.closest('.global-search')) $('#globalSearchResults').hidden = true; });
  $('#logoutButton').addEventListener('click', async () => { await api('POST', '/api/auth/logout').catch(() => {}); showAccessRequired(true); });
  $$('[data-export]').forEach((link) => link.addEventListener('click', (event) => { if (!LOCAL_FILE_MODE) return; event.preventDefault(); downloadOfflineReport(link.dataset.export); }));
  $('#sidebarToggle').addEventListener('click', () => $('#sidebar').classList.add('open')); $('#sidebarClose').addEventListener('click', () => $('#sidebar').classList.remove('open'));
  $('#primaryNav').addEventListener('click', (event) => { const button = event.target.closest('[data-route]'); if (button) navigate(button.dataset.route); }); $('#adminNav').addEventListener('click', (event) => { const button = event.target.closest('[data-route]'); if (button) navigate(button.dataset.route); });
  $('#main').addEventListener('click', handleMainClick); $('#main').addEventListener('input', handleMainInput); $('#main').addEventListener('change', handleMainInput); $('#main').addEventListener('submit', handleMainSubmit);
  $('#dialogForm').addEventListener('submit', handleDialogSubmit); $('#dialog').addEventListener('click', (event) => { if (event.target === $('#dialog')) closeDialog(); });
  $('#main').addEventListener('click', (event) => { const view = event.target.closest('[data-calendar-view]'); if (view) { state.calendarView = view.dataset.calendarView; render(); } const nav = event.target.closest('[data-calendar-nav]'); if (nav) calendarShift(nav.dataset.calendarNav === 'next' ? 1 : -1); if (event.target.closest('[data-calendar-today]')) { state.calendarDate = new Date(); render(); } });
  window.addEventListener('popstate', () => { routeFromLocation(); render(); });
  if (LOCAL_FILE_MODE) { showAccessRequired(true); return; }
  try {
    const result = await api('GET', '/api/auth/me');
    showApp(result.user);
  } catch (error) {
    if (state.route === 'about') showPublicView();
    else showAccessRequired(error.message === 'Authentication required');
    if (googleAuthError) $('#loginError').textContent = 'Google sign-in could not be completed. Try again or use email/mobile sign-in.';
  }
});
