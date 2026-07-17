-- Seed data for development

-- Insert default permissions
INSERT INTO permissions (id, name, slug, module, description) VALUES
  ('perm-001', 'View Appointments', 'appointments:read', 'appointments', 'View appointment details'),
  ('perm-002', 'Create Appointments', 'appointments:create', 'appointments', 'Create new appointments'),
  ('perm-003', 'Update Appointments', 'appointments:update', 'appointments', 'Update appointment details'),
  ('perm-004', 'Delete Appointments', 'appointments:delete', 'appointments', 'Delete appointments'),
  ('perm-005', 'View Patients', 'patients:read', 'patients', 'View patient records'),
  ('perm-006', 'Create Patients', 'patients:create', 'patients', 'Create new patients'),
  ('perm-007', 'Update Patients', 'patients:update', 'patients', 'Update patient records'),
  ('perm-008', 'Delete Patients', 'patients:delete', 'patients', 'Delete patients'),
  ('perm-009', 'View Doctors', 'doctors:read', 'doctors', 'View doctor profiles'),
  ('perm-010', 'Manage Doctors', 'doctors:manage', 'doctors', 'Manage doctor profiles'),
  ('perm-011', 'View Pharmacy', 'pharmacy:read', 'pharmacy', 'View pharmacy inventory'),
  ('perm-012', 'Manage Pharmacy', 'pharmacy:manage', 'pharmacy', 'Manage pharmacy inventory'),
  ('perm-013', 'View Billing', 'billing:read', 'billing', 'View invoices and payments'),
  ('perm-014', 'Manage Billing', 'billing:manage', 'billing', 'Create and manage invoices'),
  ('perm-015', 'View Lab Reports', 'lab:read', 'lab', 'View lab reports'),
  ('perm-016', 'Manage Lab Reports', 'lab:manage', 'lab', 'Create and manage lab reports'),
  ('perm-017', 'View Messages', 'messages:read', 'messages', 'View messages'),
  ('perm-018', 'Send Messages', 'messages:send', 'messages', 'Send messages'),
  ('perm-019', 'View Reports', 'reports:read', 'reports', 'View analytics and reports'),
  ('perm-020', 'Manage Settings', 'settings:manage', 'settings', 'Manage organization settings'),
  ('perm-021', 'Manage Users', 'users:manage', 'users', 'Manage users and roles'),
  ('perm-022', 'View Audit Logs', 'audit:read', 'audit', 'View audit logs')
ON CONFLICT (slug) DO NOTHING;
