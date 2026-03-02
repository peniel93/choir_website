const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    const existingAdmin = await prisma.user.findFirst();
    if (existingAdmin) {
        console.log('Admin user already exists. Skipping seed.');
        return;
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.create({
        data: {
            username: 'admin',
            password: hashedPassword,
            role: 'MAIN_ADMIN',
        },
    });

    console.log('Created main admin user:', admin.username);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
