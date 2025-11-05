import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const count = await prisma.product.count();

    return NextResponse.json({
      count,
    });
  } catch (error) {
    console.error('Error counting products:', error);
    return NextResponse.json({ error: 'Failed to count products' }, { status: 500 });
  }
}
