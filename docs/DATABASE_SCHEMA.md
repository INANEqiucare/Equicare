# INAN · EquiCare relational database design

The schema preserves the eight required entities and their required field names. The SQLite runtime uses the same names in snake_case. The PostgreSQL target is defined in [prisma/schema.prisma](../prisma/schema.prisma).

## Required entities

| Entity | Required fields preserved | Primary key |
| --- | --- | --- |
| Horse | `Horse_ID`, `Name`, `Birth_Date`, `Breed`, `Gender`, `Image_URL` | `horse_id` |
| Member | `Member_ID`, `Name`, `Gender`, `Phone`, `Join_Date`, `Membership_Type` | `member_id` |
| Staff | `Staff_ID`, `Name`, `Phone`, `Job_Title`, `Salary`, `Hire_Date`, `Shift` | `staff_id` |
| Stall | `Stall_ID`, `Status`, `Size` | `stall_id` |
| Event | `Event_ID`, `Event_Name`, `Event_Type`, `Event_Date`, `Location`, `Payment` | `event_id` |
| Inventory | `Item_Name`, `Category`, `Quantity_In_Stock`, `Reorder_Level` | `item_id` |
| Booking | `Booking_ID`, `Booking_Type`, `Booking_DateTime`, `Booking_Status`, `Service_Plan`, client-horse details, academy rider/guardian details, `Monthly_Fee`, `Booking_Fee` | `booking_id` |
| Location | `Location_ID`, `Zone_Name`, `Address`, `Website` | `location_id` |

## Relationships

```text
Member 1 ────< Horse.owner
Staff  1 ────< Horse.assigned_trainer
Stall  1 ────  Horse (current assignment)
Location 1 ──< Stall

Horse   1 ────< Booking >──── 1 Member
Staff   1 ────< Booking >──── 1 Location
Event   1 ────< Booking

Horse   1 ────< photos, medical_records, care_records, training_records, documents
Horse   >────< Event through HorseCompetition
Event   1 ────< EventRegistration and CompetitionResult
Member  1 ────< EventRegistration, CompetitionResult, Payment, MemberActivity

Inventory 1 ──< InventoryTransaction
Stall     1 ──< StallReservation
Booking   1 ──< BookingHistory and Payment
Event     1 ──< Payment
```

## Supporting tables

| Table | Purpose | Key integrity rule |
| --- | --- | --- |
| `user_account`, `role`, `permission`, `user_role`, `role_permission` | Authentication and RBAC | Unique username/permission code; many-to-many joins use composite keys |
| `session` | Server sessions | Expiry index and cascade on user removal |
| `audit_log` | Security and operational trace | Records action, resource, actor, and timestamp |
| `horse_photo` | Horse photographs | Horse foreign key with cascade |
| `horse_medical_record` | Veterinary history | Optional veterinarian staff foreign key; permission protected |
| `horse_care_record` | Grooming/care history | Horse and optional staff foreign keys |
| `horse_training_record` | Training history | Horse and optional staff foreign keys; rating validated |
| `horse_competition` | Horse/event participation | Composite `(horse_id, event_id)` key |
| `calendar_entry` | Cleaning, deadlines, appointments | Indexed start/end range and conflict checks |
| `event_registration` | Event participants | Event plus nullable member/horse uniqueness |
| `competition_result` | Competition results | Optional horse/member; official flag and verifier |
| `inventory_transaction` | Stock movement history | Positive movement quantity and inventory foreign key |
| `member_activity` | Member timeline | Member foreign key |
| `payment` | JOD financial records | Optional member/booking/event links; decimal amount |
| `service_rate` | Administrator-managed suggested service prices | Stable service code primary key; non-negative fee and billing period |
| `booking_history` | Booking status audit | Booking foreign key and actor |
| `stall_reservation` | Time-bound stall allocation | Stall/horse links and overlap validation |
| `document_record` | Authorized horse/member/event documents | Access scope and creator permissions |
| `announcement` | Published dashboard notices | Publication flag and archive timestamp |
| `password_reset` | Reset-token lifecycle | Store token hash only and enforce expiry |

## Constraints and validation

- Stall status is `Occupied`, `Available`, or `Maintenance`; size is `Standard` or `Large`.
- Inventory category is `Feed`, `Equipment`, `Medical`, or `Cleaning`.
- Booking and event statuses are allow-listed; cancelled records do not participate in conflict checks.
- Member-owned horse details and academy student details are stored on their booking request. Initial service fees are seeded as estimates in `service_rate`; an administrator can update them. Booking/event/race fees create `Pending` payment rows and are never treated as paid automatically.
- Youth Academy applicants must be ages 12–18 on the application date; a parent/guardian contact is required for applicants under 18.
- Race registrations require a horse owned by the member, with healthy and race-ready status. Event registrations check event status, deadline, capacity, duplicate entries, and member ownership.
- Venue rentals are stored as member-owned bookings and checked for overlaps against active bookings and scheduled events at the same location.
- Dates must parse as valid dates; booking duration and stock movements must be positive whole numbers.
- A horse cannot be assigned to an occupied stall; a stall reservation cannot overlap another active reservation.
- A booking cannot overlap an active booking for the same horse, staff member, or location.
- `onDelete: SetNull` protects operational history when a referenced master record is archived or removed; dependent horse history cascades from its horse.
- Indexed fields support dashboard counts, date ranges, names, status filters, and global search.
