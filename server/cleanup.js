const { sequelize } = require('./src/config/database');

async function cleanup() {
  try {
    await sequelize.authenticate();
    console.log('Connected to database');

    // Delete incomplete user registrations
    await sequelize.query(`
      DELETE FROM users 
      WHERE email IN ('danisyed26@gmail.com', 'daniyalali2611@gmail.com')
    `);

    console.log('✓ Cleaned up incomplete registrations');

    // Show remaining users
    const [remaining] = await sequelize.query('SELECT email, role FROM users');
    console.log('\nRemaining users:');
    console.table(remaining);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

cleanup();
