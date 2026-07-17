-- RLS Policies for Multi-Tenant Isolation
-- Each table is isolated by organization_id

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE pharmacy_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE lab_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Organization isolation policies
CREATE POLICY tenant_isolation ON users
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON patients
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON appointments
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON doctors
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON departments
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON pharmacy_items
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON inventory_items
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON invoices
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON lab_reports
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON messages
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON notifications
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

CREATE POLICY tenant_isolation ON audit_logs
  USING (organization_id = (SELECT (current_setting('request.jwt.claims', true)::json->>'organization_id')::uuid));

-- Create function to set JWT claim for tenant
CREATE OR REPLACE FUNCTION set_tenant_context()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM set_config('request.jwt.claims', 
    json_build_object('organization_id', NEW.organization_id)::text, 
    true);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_org_email ON users(organization_id, email);
CREATE INDEX IF NOT EXISTS idx_patients_search ON patients USING gin(to_tsvector('english', first_name || ' ' || last_name));
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(organization_id, date);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(organization_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(organization_id, conversation_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications(organization_id, user_id, is_read);
