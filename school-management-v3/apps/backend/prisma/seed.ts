import { PrismaClient, UserRole, Standard, SubjectType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash password
  const hashedPassword = await bcrypt.hash('admin123', 12);

  // Create Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@school.com' },
    update: {},
    create: {
      email: 'admin@school.com',
      username: 'admin',
      passwordHash: hashedPassword,
      role: UserRole.ADMIN,
      isActive: true,
    },
  });
  console.log('✅ Created admin user:', adminUser.email);

  // Create Teacher User
  const teacherUser = await prisma.user.create({
    data: {
      email: 'john.doe@school.com',
      username: 'john.doe',
      passwordHash: await bcrypt.hash('teacher123', 12),
      role: UserRole.TEACHER,
      isActive: true,
      teacher: {
        create: {
          firstName: 'John',
          lastName: 'Doe',
          phoneNumber: '+1234567890',
          dateOfBirth: new Date('1985-06-15'),
          joiningDate: new Date('2020-08-01'),
          qualification: 'M.Sc. Mathematics',
          address: '123 School Street, City',
        },
      },
    },
  });
  console.log('✅ Created teacher user:', teacherUser.email);

  // Create Student User
  const studentUser = await prisma.user.create({
    data: {
      email: 'jane.smith@school.com',
      username: 'jane.smith',
      passwordHash: await bcrypt.hash('student123', 12),
      role: UserRole.STUDENT,
      isActive: true,
      student: {
        create: {
          firstName: 'Jane',
          lastName: 'Smith',
          standard: Standard.CLASS_10,
          rollNumber: 'S10001',
          dateOfBirth: new Date('2008-04-20'),
          admissionDate: new Date('2018-04-01'),
          parentContact: '+1234567891',
          address: '456 Student Avenue, City',
        },
      },
    },
  });
  console.log('✅ Created student user:', studentUser.email);

  // Create Subjects
  const mathSubject = await prisma.subject.create({
    data: {
      code: 'MATH10',
      name: 'Mathematics',
      standard: Standard.CLASS_10,
      type: SubjectType.CORE,
      maxMarks: 100,
      passMarks: 40,
      description: 'Mathematics for Class 10',
      isActive: true,
    },
  });

  const scienceSubject = await prisma.subject.create({
    data: {
      code: 'SCI10',
      name: 'Science',
      standard: Standard.CLASS_10,
      type: SubjectType.CORE,
      maxMarks: 100,
      passMarks: 40,
      description: 'Science for Class 10',
      isActive: true,
    },
  });

  const sportsActivity = await prisma.subject.create({
    data: {
      code: 'SPORTS10',
      name: 'Sports',
      standard: Standard.CLASS_10,
      type: SubjectType.EXTRA_CURRICULAR,
      maxMarks: 50,
      passMarks: 20,
      description: 'Physical Education and Sports',
      isActive: true,
    },
  });
  console.log('✅ Created subjects');

  // Assign subject to teacher
  await prisma.teacherSubject.create({
    data: {
      teacherId: teacherUser.teacher!.id,
      subjectId: mathSubject.id,
    },
  });
  console.log('✅ Assigned subject to teacher');

  // Create Extra Activity
  const footballActivity = await prisma.extraActivity.create({
    data: {
      code: 'FOOTBALL',
      name: 'Football',
      standard: Standard.CLASS_10,
      description: 'School Football Team',
      isActive: true,
    },
  });
  console.log('✅ Created extra-curricular activity');

  // Enroll student in activity
  await prisma.studentExtraActivity.create({
    data: {
      studentId: studentUser.student!.id,
      activityId: footballActivity.id,
    },
  });
  console.log('✅ Enrolled student in activity');

  // Create Test
  const midtermTest = await prisma.test.create({
    data: {
      name: 'Midterm Examination',
      subjectId: mathSubject.id,
      standard: Standard.CLASS_10,
      maxMarks: 100,
      passMarks: 40,
      testDate: new Date('2024-06-15'),
      description: 'Midterm examination for Mathematics',
    },
  });
  console.log('✅ Created test');

  // Add test result
  await prisma.testResult.create({
    data: {
      testId: midtermTest.id,
      studentId: studentUser.student!.id,
      marksObtained: 85,
      remarks: 'Excellent performance',
    },
  });
  console.log('✅ Added test result');

  // Create Account
  await prisma.account.create({
    data: {
      code: 'ACC001',
      description: 'School Fee Collection',
      category: 'Revenue',
      balance: 50000.00,
    },
  });
  console.log('✅ Created account');

  console.log('');
  console.log('🎉 Seeding completed successfully!');
  console.log('');
  console.log('📝 Login Credentials:');
  console.log('-----------------------------------');
  console.log('Admin:');
  console.log('  Email: admin@school.com');
  console.log('  Password: admin123');
  console.log('');
  console.log('Teacher:');
  console.log('  Email: john.doe@school.com');
  console.log('  Password: teacher123');
  console.log('');
  console.log('Student:');
  console.log('  Email: jane.smith@school.com');
  console.log('  Password: student123');
  console.log('-----------------------------------');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
