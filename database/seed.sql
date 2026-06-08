insert into public.projects (
  title,
  document_number,
  scheme,
  approved_budget_year1,
  report_deadline
) values (
  'Model Pembelajaran Fisika STEM-Adaptif Berbasis Potensi Alam dan Kearifan Lokal untuk Literasi Kebencanaan Siswa SMP Kawasan Rawan Bencana Hidrometeorologi Aceh',
  'PP-251000240684',
  'Penelitian Fundamental - Reguler',
  139400000,
  '2026-11-30'
);

-- Setelah project dibuat, ganti PROJECT_ID dengan id project yang muncul.

insert into public.project_members (project_id, email, full_name, role) values
  ('PROJECT_ID', 'nurul.fajri@serambimekkah.ac.id', 'Dr. Nurul Fajri Saminan, M.Pd', 'project_owner'),
  ('PROJECT_ID', 'aroelcendekia@gmail.com', 'Muhammad Khairul, S.Pd., M.Pd', 'member');

insert into public.budget_categories (project_id, name, planned_amount) values
  ('PROJECT_ID', 'Analisis Data', 7380000),
  ('PROJECT_ID', 'Bahan dan ATK', 34950000),
  ('PROJECT_ID', 'Honorarium Tim', 18790000),
  ('PROJECT_ID', 'Pelaporan dan Luaran', 22280000),
  ('PROJECT_ID', 'Pengumpulan Data', 37000000),
  ('PROJECT_ID', 'Sewa dan Transport', 19000000);
