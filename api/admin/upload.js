import { put } from '@vercel/blob';
import { verifySession, readJsonBody } from '../_auth.js';

const ALLOWED_TYPES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp'
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const session = verifySession(req);
  if (!session) {
    return res.status(401).json({ error: 'Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.' });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(500).json({ error: 'Chưa kết nối Vercel Blob Storage.' });
  }

  try {
    const body = await readJsonBody(req, 5 * 1024 * 1024);
    const contentType = String(body.contentType || 'image/jpeg').toLowerCase();
    const ext = ALLOWED_TYPES[contentType];
    if (!ext) {
      return res.status(400).json({ error: 'Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP.' });
    }

    const base64 = String(body.dataBase64 || '').replace(/^data:[^;]+;base64,/, '');
    if (!base64) {
      return res.status(400).json({ error: 'Thiếu dữ liệu hình ảnh.' });
    }

    const buffer = Buffer.from(base64, 'base64');
    if (buffer.length > 3.5 * 1024 * 1024) {
      return res.status(413).json({ error: 'Ảnh vượt quá giới hạn 3.5 MB sau khi nén.' });
    }

    const rawName = String(body.filename || 'dish')
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'dish';

    const pathname = `cms/uploads/${rawName}-${Date.now()}.${ext}`;
    const blob = await put(pathname, buffer, {
      access: 'public',
      addRandomSuffix: true,
      contentType: contentType === 'image/jpg' ? 'image/jpeg' : contentType
    });

    return res.status(200).json({ ok: true, url: blob.url });
  } catch (err) {
    console.error('POST /api/admin/upload error:', err);
    return res.status(500).json({ error: 'Tải ảnh lên thất bại.' });
  }
}
