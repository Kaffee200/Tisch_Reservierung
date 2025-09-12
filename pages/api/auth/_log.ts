// pages/api/auth/_log.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		console.log('🔐 Login-Log:', req.body);
		res.status(200).json({ success: true });
	} catch (error) {
		console.error('❌ Fehler in /api/auth/_log:', error);
		res.status(500).json({ error: 'Serverfehler' });
	}
}
