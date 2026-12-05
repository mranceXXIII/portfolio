// All certificates from the Google Drive folder "My DataCamp Certificates"
// (https://drive.google.com/drive/folders/13dyPVdFxQnznWQbk7hM4Osm7qnGVhnKb).
// Each PDF was copied and converted to PNG under public/certificates/.
// Dates and titles verified from the certificate documents themselves.
const BASE = import.meta.env.BASE_URL

const img = (slug) => `${BASE}certificates/${slug}.png`

export const driveFolder =
  'https://drive.google.com/drive/folders/13dyPVdFxQnznWQbk7hM4Osm7qnGVhnKb'

export const certificates = [
  // ── DataCamp — official certifications ───────────────────────────────
  { name: 'Data Engineer', issuer: 'DataCamp', date: 'Nov 2026', image: img('de0011004894474') },
  { name: 'Associate Data Engineer', issuer: 'DataCamp', date: 'Nov 2026', image: img('dea0018961583909') },
  { name: 'Associate Data Engineer in SQL', issuer: 'DataCamp', date: 'Mar 2026', image: img('associate-data-engineer-in-sql') },
  // ── Microsoft (Udemy prep courses) ───────────────────────────────────
  { name: 'AZ-900: Microsoft Azure Fundamentals', issuer: 'Udemy', date: 'Jan 2026', image: img('az-900-certificate'), icon: 'azure' },
  { name: 'DP-700 prep: Fabric Data Engineer Associate', issuer: 'Udemy', date: 'Jan 2026', image: img('dp-700'), material: 'dataset' },
  // ── DataCamp — SQL & databases ───────────────────────────────────────
  { name: 'Intermediate SQL', issuer: 'DataCamp', date: 'Feb 2026', image: img('intermediate-sql'), material: 'database' },
  { name: 'Introduction to Relational Databases in SQL', issuer: 'DataCamp', date: 'Mar 2026', image: img('introduction-to-relational-databases-in-sql'), material: 'table' },
  { name: 'PostgreSQL Summary Stats and Window Functions', issuer: 'DataCamp', date: 'Jun 2026', image: img('postgresql-summary-stats-and-window-functions'), material: 'functions' },
  { name: 'Introduction to Snowflake SQL', issuer: 'DataCamp', date: 'Mar 2026', image: img('introduction-to-snowflake-sql'), icon: 'snowflake' },
  { name: 'Database Design', issuer: 'DataCamp', date: 'Mar 2026', image: img('database-design'), material: 'schema' },
  // ── DataCamp — data engineering & analytics ──────────────────────────
  { name: 'Understanding Data Engineering', issuer: 'DataCamp', date: 'Feb 2026', image: img('understanding-data-engineering'), material: 'engineering' },
  { name: 'Data Warehousing Concepts', issuer: 'DataCamp', date: 'Mar 2026', image: img('data-warehousing-concept'), material: 'warehouse' },
  { name: 'Cleaning Data with PySpark', issuer: 'DataCamp', date: 'Jun 2026', image: img('cleaning-data-with-pyspark'), material: 'cleaning_services' },
  { name: 'Exploratory Data Analysis in Python', issuer: 'DataCamp', date: 'Feb 2026', image: img('exploratory-data-analysis-in-python'), material: 'query_stats' },
  { name: 'Understanding Data Visualization', issuer: 'DataCamp', date: 'Mar 2026', image: img('understanding-data-visualization'), material: 'monitoring' },
  // ── DataCamp — cloud & AI ────────────────────────────────────────────
  { name: 'Understanding Cloud Computing', issuer: 'DataCamp', date: 'Mar 2026', image: img('understanding-cloud-computing'), material: 'cloud' },
  { name: 'Introduction to AI Agents', issuer: 'DataCamp', date: 'Feb 2026', image: img('introduction-to-ai-agents'), icon: 'claude' },
  // ── Academic & other ─────────────────────────────────────────────────
  { name: 'VJal Institute Certificate', issuer: 'VJal Institute', date: '2026', image: img('vjal-institute'), material: 'school' },
  { name: 'Certificate of Recognition — Syllabi Compliance', issuer: 'Romblon State University', date: '2026', image: img('rance-mark-joshua'), material: 'workspace_premium' },
]
