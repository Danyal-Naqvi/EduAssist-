require('dotenv').config();
const { User, Student, Tutor, University, Course, Module } = require('./src/models');
const bcrypt = require('bcryptjs');

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database with sample data...');

    // Create Universities
    const universities = await University.bulkCreate([
      { name: 'University of Dar es Salaam', abbreviation: 'UDSM', location: 'Dar es Salaam' },
      { name: 'Ardhi University', abbreviation: 'ARU', location: 'Dar es Salaam' },
      { name: 'Muhimbili University of Health and Allied Sciences', abbreviation: 'MUHAS', location: 'Dar es Salaam' },
      { name: 'Sokoine University of Agriculture', abbreviation: 'SUA', location: 'Morogoro' },
      { name: 'Mzumbe University', abbreviation: 'MU', location: 'Morogoro' }
    ]);
    console.log('✅ Created 5 universities');

    // Create Courses
    const courses = await Course.bulkCreate([
      { name: 'Computer Science', code: 'CS', universityId: universities[0].id },
      { name: 'Information Technology', code: 'IT', universityId: universities[0].id },
      { name: 'Business Administration', code: 'BBA', universityId: universities[4].id },
      { name: 'Medicine', code: 'MD', universityId: universities[2].id },
      { name: 'Engineering', code: 'ENG', universityId: universities[1].id }
    ]);
    console.log('✅ Created 5 courses');

    // Create Modules
    const modules = await Module.bulkCreate([
      { name: 'Data Structures', code: 'CS201', courseId: courses[0].id, credits: 4 },
      { name: 'Database Systems', code: 'CS301', courseId: courses[0].id, credits: 4 },
      { name: 'Web Development', code: 'IT202', courseId: courses[1].id, credits: 3 },
      { name: 'Accounting', code: 'BBA101', courseId: courses[2].id, credits: 3 },
      { name: 'Anatomy', code: 'MD101', courseId: courses[3].id, credits: 5 }
    ]);
    console.log('✅ Created 5 modules');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create Student User
    const studentUser = await User.create({
      email: 'john.student@eduassist.tz',
      password: hashedPassword,
      role: 'student',
      isVerified: true
    });

    const student = await Student.create({
      userId: studentUser.id,
      name: 'John Doe',
      phoneNumber: '+255712345678',
      universityId: universities[0].id,
      courseId: courses[0].id,
      yearOfStudy: 2,
      registrationNumber: 'UDSM/2023/12345'
    });
    console.log('✅ Created sample student');

    // Create Tutor User
    const tutorUser = await User.create({
      email: 'jane.tutor@eduassist.tz',
      password: hashedPassword,
      role: 'tutor',
      isVerified: true
    });

    const tutor = await Tutor.create({
      userId: tutorUser.id,
      name: 'Jane Smith',
      phoneNumber: '+255712345679',
      universityId: universities[0].id,
      yearOfStudy: 4,
      bio: 'Experienced CS student passionate about teaching',
      hourlyRate: 10000,
      isVerified: true,
      preferredMode: 'online'
    });
    console.log('✅ Created sample tutor');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Sample Credentials:');
    console.log('Student - Email: john.student@eduassist.tz | Password: password123');
    console.log('Tutor - Email: jane.tutor@eduassist.tz | Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
