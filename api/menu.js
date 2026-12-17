import { list } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(200).json({ source: 'default', data: null });
  }

  try {
    const { blobs } = await list({ prefix: 'cms/menu-data.json', limit: 5 });
    const exact = blobs.find((b) => b.pathname === 'cms/menu-data.json') || blobs[0];
    if (!exact) {
      return res.status(200).json({ source: 'default', data: null });
    }

    const upstream = await fetch(`${exact.url}?ts=${Date.now()}`, { cache: 'no-store' });
    if (!upstream.ok) {
      return res.status(200).json({ source: 'default', data: null });
    }
    const data = await upstream.json();
    return res.status(200).json({
      source: 'blob',
      updatedAt: exact.uploadedAt,
      data
    });
  } catch (err) {
    console.error('GET /api/menu error:', err);
    return res.status(200).json({ source: 'default', data: null });
  }
}
