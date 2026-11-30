import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const filename = searchParams.get('filename') || 'upload.jpg';

  if (!request.body) {
    return NextResponse.json({ error: 'No se envió ningún archivo' }, { status: 400 });
  }

  try {
    const blob = await put(filename, request.body, {
      access: 'public',
    });

    return NextResponse.json(blob);
  } catch (error: any) {
    console.error('Error al subir archivo a Vercel Blob:', error);
    return NextResponse.json(
      { error: error.message || 'Error al procesar la subida a Vercel Blob' },
      { status: 500 }
    );
  }
}
