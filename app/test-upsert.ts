import { prisma } from './lib/prisma';

async function testUpsert() {
	const email = 'test@example.com';
	const name = 'Testuser';

	const user = await prisma.user.upsert({
		where: { email },
		update: {},
		create: {
			name,
			email,
			role: 'GUEST',
			password: null,
		},
	});

	console.log('User erfolgreich erstellt:', user);
}

testUpsert();
