DELETE FROM sessions;

UPDATE users
SET email = replace(email, '@degrao.demo', '@degrao.local')
WHERE email LIKE '%@degrao.demo';

UPDATE users
SET email = 'luiza@degrao.local'
WHERE id = 'admin-1';
