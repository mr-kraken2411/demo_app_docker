-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO todos (title, description, completed) VALUES
    ('Learn Docker', 'Containerize applications', false),
    ('Learn Kubernetes', 'Orchestrate containers', false),
    ('Deploy to production', 'Put it all together', false)
ON CONFLICT DO NOTHING;