-- Insert sample users
INSERT INTO users (id, email, password_hash, role, first_name, last_name, phone, location) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'admin@jobboard.com', '$2b$10$hash1', 'admin', 'Admin', 'User', '+1234567890', 'New York, NY'),
('550e8400-e29b-41d4-a716-446655440002', 'employer@techcorp.com', '$2b$10$hash2', 'employer', 'John', 'Manager', '+1234567891', 'San Francisco, CA'),
('550e8400-e29b-41d4-a716-446655440003', 'jane.seeker@email.com', '$2b$10$hash3', 'job_seeker', 'Jane', 'Developer', '+1234567892', 'Austin, TX'),
('550e8400-e29b-41d4-a716-446655440004', 'mike.cto@startup.com', '$2b$10$hash4', 'employer', 'Mike', 'CTO', '+1234567893', 'Seattle, WA'),
('550e8400-e29b-41d4-a716-446655440005', 'sarah.dev@email.com', '$2b$10$hash5', 'job_seeker', 'Sarah', 'Johnson', '+1234567894', 'Denver, CO');

-- Insert sample companies
INSERT INTO companies (id, name, description, website, industry, size, location, created_by) VALUES
('650e8400-e29b-41d4-a716-446655440001', 'TechCorp Solutions', 'Leading technology solutions provider specializing in cloud computing and AI.', 'https://techcorp.com', 'Technology', '100-500', 'San Francisco, CA', '550e8400-e29b-41d4-a716-446655440002'),
('650e8400-e29b-41d4-a716-446655440002', 'StartupXYZ', 'Innovative fintech startup disrupting the payment industry.', 'https://startupxyz.com', 'Fintech', '10-50', 'Seattle, WA', '550e8400-e29b-41d4-a716-446655440004'),
('650e8400-e29b-41d4-a716-446655440003', 'Global Consulting Inc', 'Management consulting firm serving Fortune 500 companies.', 'https://globalconsulting.com', 'Consulting', '500+', 'New York, NY', '550e8400-e29b-41d4-a716-446655440002');

-- Insert sample jobs
INSERT INTO jobs (id, title, description, requirements, salary_min, salary_max, job_type, experience_level, location, remote, skills, company_id, posted_by) VALUES
('750e8400-e29b-41d4-a716-446655440001', 'Senior Full Stack Developer', 'We are seeking a talented Senior Full Stack Developer to join our growing team. You will be responsible for developing and maintaining web applications using modern technologies.', 'Bachelor''s degree in Computer Science or related field. 5+ years of experience with React, Node.js, and PostgreSQL. Experience with cloud platforms (AWS/Azure).', 120000, 160000, 'full-time', 'senior', 'San Francisco, CA', true, '{"React","Node.js","PostgreSQL","AWS","TypeScript"}', '650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002'),
('750e8400-e29b-41d4-a716-446655440002', 'Frontend Developer', 'Join our startup as a Frontend Developer and help build the next generation of fintech applications. Work with cutting-edge technologies in a fast-paced environment.', '3+ years of experience with React or Vue.js. Strong understanding of HTML, CSS, and JavaScript. Experience with responsive design and modern build tools.', 80000, 120000, 'full-time', 'mid', 'Seattle, WA', true, '{"React","Vue.js","JavaScript","CSS","HTML","Webpack"}', '650e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440004'),
('750e8400-e29b-41d4-a716-446655440003', 'DevOps Engineer', 'Looking for an experienced DevOps Engineer to manage our cloud infrastructure and deployment pipelines.', 'Experience with Kubernetes, Docker, CI/CD pipelines. Knowledge of cloud platforms and infrastructure as code.', 100000, 140000, 'full-time', 'mid', 'Remote', true, '{"Kubernetes","Docker","AWS","Terraform","Jenkins"}', '650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002');

-- Insert job seeker profiles
INSERT INTO job_seeker_profiles (user_id, bio, skills, experience_years, education, linkedin_url, github_url) VALUES
('550e8400-e29b-41d4-a716-446655440003', 'Passionate full-stack developer with 4 years of experience building scalable web applications.', '{"JavaScript","React","Node.js","Python","PostgreSQL","Docker"}', 4, 'BS Computer Science - University of Texas', 'https://linkedin.com/in/jane-developer', 'https://github.com/jane-dev'),
('550e8400-e29b-41d4-a716-446655440005', 'Frontend specialist with expertise in modern JavaScript frameworks and responsive design.', '{"React","Vue.js","TypeScript","CSS","HTML","Figma"}', 3, 'BS Web Development - Colorado State University', 'https://linkedin.com/in/sarah-johnson', 'https://github.com/sarah-j');

-- Insert sample applications
INSERT INTO applications (job_id, user_id, cover_letter, status) VALUES
('750e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', 'I am very interested in this Senior Full Stack Developer position. My experience with React and Node.js makes me a great fit for your team.', 'pending'),
('750e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440005', 'I would love to contribute to your fintech startup as a Frontend Developer. I have extensive experience with React and modern frontend technologies.', 'reviewed');
