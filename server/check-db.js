const { sequelize } = require('./src/config/database');

async function checkDatabase() {
  try {
    await sequelize.authenticate();
    console.log('✓ Connected to database\n');

    // List all tables
    const [tables] = await sequelize.query(`
      SELECT tablename FROM pg_tables 
      WHERE schemaname = 'public' 
      ORDER BY tablename
    `);
    console.log('=== ALL TABLES ===');
    console.table(tables);

    // Check students table columns
    console.log('\n=== STUDENTS TABLE COLUMNS ===');
    const [studentCols] = await sequelize.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'students'
      ORDER BY ordinal_position
    `);
    console.table(studentCols);

    // Count records
    console.log('\n=== RECORD COUNTS ===');
    const [userCount] = await sequelize.query('SELECT COUNT(*) as count FROM users');
    const [studentCount] = await sequelize.query('SELECT COUNT(*) as count FROM students');
    const [tutorCount] = await sequelize.query('SELECT COUNT(*) as count FROM tutors');
    
    console.log(`Users: ${userCount[0].count}`);
    console.log(`Students: ${studentCount[0].count}`);
    console.log(`Tutors: ${tutorCount[0].count}`);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkDatabase();
