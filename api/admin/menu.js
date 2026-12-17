import { put, del, list } from '@vercel/blob';
import { verifySession, readJsonBody } from '../_auth.js';

const MENU_BLOB_PATH = 'cms/menu-data.json';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const session = verifySession(req);
  if (!session) {
    return res.status(401).json({ error: 'Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.' });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(500).json({ error: 'Chưa kết nối Vercel Blob Storage.' });
  }

  if (req.method === 'PUT') {
    try {
      const body = await readJsonBody(req, 4 * 1024 * 1024);
      if (
        !body ||
        !Array.isArray(body.categories) ||
        !Array.isArray(body.items) ||
        !Array.isArray(body.extras)
      ) {
        return res.status(400).json({ error: 'Cấu trúc dữ liệu menu không hợp lệ.' });
      }

      const payload = {
        categories: body.categories,
        items: body.items,
        extras: body.extras,
        updatedAt: new Date().toISOString(),
        updatedBy: session.username
      };

      const blob = await put(MENU_BLOB_PATH, JSON.stringify(payload, null, 2), {
        access: 'public',
        allowOverwrite: true,
        addRandomSuffix: false,
        contentType: 'application/json',
        cacheControlMaxAge: 0
      });

      return res.status(200).json({
        ok: true,
        url: blob.url,
        updatedAt: payload.updatedAt
      });
    } catch (err) {
      console.error('PUT /api/admin/menu error:', err);
      return res.status(500).json({ error: 'Không thể lưu menu lên Vercel Blob.' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const { blobs } = await list({ prefix: MENU_BLOB_PATH, limit: 10 });
      for (const b of blobs) {
        await del(b.url);
      }
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('DELETE /api/admin/menu error:', err);
      return res.status(500).json({ error: 'Không thể khôi phục menu mặc định.' });
    }
  }

  res.setHeader('Allow', 'PUT, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
