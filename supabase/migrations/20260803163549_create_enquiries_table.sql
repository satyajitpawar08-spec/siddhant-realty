/*
# Create enquiries table for callback form

1. New Tables
- `enquiries`
  - `id` (uuid, primary key)
  - `name` (text, not null) - enquirer's full name
  - `phone` (text, not null) - contact phone number
  - `email` (text, nullable) - contact email if provided
  - `service` (text, nullable) - selected service interest
  - `budget` (text, nullable) - selected budget range
  - `message` (text, nullable) - free-form message
  - `status` (text, default 'new') - enquiry status for tracking
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `enquiries`.
- Allow anon + authenticated INSERT so the public callback form can submit without sign-in.
- No SELECT/UPDATE/DELETE for anon — enquiries are private to the company owner (read via dashboard/SQL).
- This is a single-tenant no-auth app: the public form only writes; reading is done server-side by the owner.

3. Notes
- Only INSERT is exposed publicly; visitors cannot read or list other people's enquiries.
- status defaults to 'new' so the owner can triage incoming enquiries.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  service text,
  budget text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries"
  ON enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
