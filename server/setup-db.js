require('dotenv').config();
const { sequelize } = require('./src/models');

async function setupDatabase() {
  try {
    console.log('🔄 Testing database connection...');
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    console.log('🔄 Syncing database models...');
    // Use { alter: true } in development to update existing tables
    // Use { force: true } to drop and recreate all tables (WARNING: deletes all data)
    await sequelize.sync({ alter: true });
    console.log('✅ All models synchronized successfully.');

    console.log('🎉 Database setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Unable to set up database:', error);
    process.exit(1);
  }
}

setupDatabase();
