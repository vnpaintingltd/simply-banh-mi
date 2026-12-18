import { createSessionCookie, clearSessionCookie, verifySession, safeEqual, readJsonBody } from '../_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'GET') {
    const session = verifySession(req);
    if (!session) {
      return res.status(200).json({ authenticated: false });
    }
    return res.status(200).json({ authenticated: true, username: session.username });
  }

  if (req.method === 'POST') {
    try {
      const body = await readJsonBody(req, 64 * 1024);
      const expectedUser = (process.env.ADMIN_USERNAME || 'admin').trim();
      const expectedPass = process.env.ADMIN_PASSWORD;

      if (!expectedPass) {
        return res.status(500).json({ error: 'Chưa cấu hình ADMIN_PASSWORD trên máy chủ.' });
      }

      const usernameOk = safeEqual(
        String(body.username || '').trim().toLowerCase(),
        expectedUser.toLowerCase()
      );
      const passwordOk = safeEqual(
        String(body.password || '').trim(),
        String(expectedPass).trim()
      );

      if (!usernameOk || !passwordOk) {
        return res.status(401).json({ error: 'Sai tên đăng nhập hoặc mật khẩu.' });
      }

      res.setHeader('Set-Cookie', createSessionCookie(expectedUser));
      return res.status(200).json({ ok: true, username: expectedUser });
    } catch {
      return res.status(400).json({ error: 'Dữ liệu đăng nhập không hợp lệ.' });
    }
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearSessionCookie());
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
