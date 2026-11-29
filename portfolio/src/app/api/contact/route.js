import { NextResponse } from 'next/server';
import { profile } from '../../../data/portfolioData';

const ALLOWED_ORIGINS = [
  'https://pravinportfoliosites.netlify.app',
  'http://localhost:3000',
  'http://localhost:3001',
];

function getCorsHeaders(origin) {
  const allowedOrigin = ALLOWED_ORIGINS.includes(origin)
    ? origin
    : ALLOWED_ORIGINS[0];

  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

export async function OPTIONS(request) {
  const origin = request.headers.get('origin') || '';
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(origin),
  });
}

export async function POST(request) {
  const origin = request.headers.get('origin') || '';
  const corsHeaders = getCorsHeaders(origin);

  try {
    const body = await request.json();
    const payload = {
      name: (body?.name || '').toString().trim(),
      email: (body?.email || '').toString().trim(),
      message: (body?.message || '').toString().trim(),
      submittedAt: body?.submittedAt || new Date().toISOString(),
      origin: origin || (body?.origin || '').toString().trim() || ALLOWED_ORIGINS[0],
    };

    if (!payload.name || !payload.email || !payload.message) {
      return NextResponse.json(
        { status: 'error', message: 'Missing required fields' },
        { status: 400, headers: corsHeaders }
      );
    }

    const res = await fetch(profile.contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json(
        { status: 'error', message: 'Google Sheet endpoint rejected request' },
        { status: 502, headers: corsHeaders }
      );
    }

    return NextResponse.json(
      { status: 'success', message: 'Saved to Google Sheet' },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: error?.message || 'Server error' },
      { status: 500, headers: corsHeaders }
    );
  }
}
