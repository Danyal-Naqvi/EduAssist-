const { sequelize } = require('./src/config/database');

async function fixMissingProfiles() {
  try {
    await sequelize.authenticate();
    console.log('✓ Connected to database\n');

    // Get john.student user
    const [users] = await sequelize.query(`
      SELECT id, email, role FROM users WHERE email = 'john.student@eduassist.tz'
    `);

    if (users.length === 0) {
      console.log('❌ john.student@eduassist.tz not found');
      process.exit(1);
    }

    const johnUser = users[0];
    console.log(`Found user: ${johnUser.email} (${johnUser.role})`);

    // Check if student profile exists
    const [students] = await sequelize.query(`
      SELECT * FROM students WHERE "userId" = '${johnUser.id}'
    `);

    if (students.length > 0) {
      console.log('✓ Student profile already exists');
      console.table(students[0]);
      process.exit(0);
    }

    // Get a university
    const [universities] = await sequelize.query('SELECT id, name FROM universities LIMIT 1');
    if (universities.length === 0) {
      console.log('❌ No universities found. Need to seed universities first.');
      process.exit(1);
    }

    // Get a course
    const [courses] = await sequelize.query('SELECT id, name FROM courses LIMIT 1');
    if (courses.length === 0) {
      console.log('❌ No courses found. Need to seed courses first.');
      process.exit(1);
    }

    // Create student profile
    const studentId = require('crypto').randomUUID();
    await sequelize.query(`
      INSERT INTO students 
      ("id", "userId", "name", "phoneNumber", "universityId", "courseId", "registrationNumber", "yearOfStudy", "createdAt", "updatedAt")
      VALUES 
      ('${studentId}', '${johnUser.id}', 'John Doe', '+255712345678', '${universities[0].id}', '${courses[0].id}', 'UDSM/2023/12345', 2, NOW(), NOW())
    `);

    console.log('\n✅ Created student profile for john.student@eduassist.tz');
    console.log('\n📝 Credentials:');
    console.log('Email: john.student@eduassist.tz');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    console.error(error);
    process.exit(1);
  }
}

fixMissingProfiles();
