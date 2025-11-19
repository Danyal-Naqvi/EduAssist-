const bcrypt = require('bcryptjs');
const { User, Student, Tutor } = require('../models');
const { sequelize } = require('../config/database');
const { generateToken } = require('../utils/jwtHelper');
const { sendVerificationEmail } = require('./emailService');
const crypto = require('crypto');

const generateVerificationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

exports.register = async (userData) => {
  const { email, password, role, ...profileData } = userData;

  // Start transaction
  const transaction = await sequelize.transaction();

  try {
    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      role,
      verificationToken: generateVerificationToken(),
      isVerified: true // Auto-verify for development
    }, { transaction });

    // Create profile based on role
    if (role === 'student') {
      // Filter out empty strings and convert yearOfStudy to integer
      const studentData = {
        userId: user.id,
        name: profileData.name,
        phoneNumber: profileData.phoneNumber,
        universityId: profileData.universityId || null,
        courseId: profileData.courseId || null,
        registrationNumber: profileData.registrationNumber || null,
        yearOfStudy: profileData.yearOfStudy ? parseInt(profileData.yearOfStudy) : null
      };
      
      await Student.create(studentData, { transaction });
    } else if (role === 'tutor') {
      // Filter out empty strings and convert numeric fields
      const tutorData = {
        userId: user.id,
        name: profileData.name,
        phoneNumber: profileData.phoneNumber,
        universityId: profileData.universityId || null,
        yearOfStudy: profileData.yearOfStudy ? parseInt(profileData.yearOfStudy) : null,
        bio: profileData.bio,
        hourlyRate: profileData.hourlyRate ? parseFloat(profileData.hourlyRate) : null,
        preferredMode: profileData.preferredMode || 'both'
      };
      
      await Tutor.create(tutorData, { transaction });
    }

    // Commit transaction
    await transaction.commit();

    // Send verification email (optional in development)
    try {
      await sendVerificationEmail(email, user.verificationToken);
    } catch (emailError) {
      console.log('Email sending failed (non-critical):', emailError.message);
    }

    return { message: 'Registration successful. Please verify your email.' };
  } catch (error) {
    // Rollback transaction on error
    await transaction.rollback();
    console.error('Registration error:', error);
    throw error;
  }
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  
  if (!isValidPassword) {
    throw new Error('Invalid credentials');
  }

  // TODO: Re-enable email verification in production
  // if (!user.isVerified) {
  //   throw new Error('Please verify your email first');
  // }

  const token = generateToken({ id: user.id, role: user.role });

  return { token, user: { id: user.id, email: user.email, role: user.role } };
};

exports.verifyEmail = async (token) => {
  const user = await User.findOne({ where: { verificationToken: token } });
  
  if (!user) {
    throw new Error('Invalid verification token');
  }

  user.isVerified = true;
  user.verificationToken = null;
  await user.save();

  return { message: 'Email verified successfully' };
};
