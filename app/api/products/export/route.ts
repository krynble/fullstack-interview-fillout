import { prisma } from '@/lib/prisma';

function escapeCSVValue(value: any) {
  if (value === null || value === undefined) return '';
  const s = String(value);
  // Escape double quotes by doubling them and wrap in quotes if it contains comma/newline/quote
  if (/[",\n\r]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function generateCSV(products: any[]) {
  const headers = ['ID', 'Name', 'Description', 'Price', 'Brand', 'Category', 'Inventory'];
  const rows = products.map((p) => [
    escapeCSVValue(p.id),
    escapeCSVValue(p.name),
    escapeCSVValue(p.description),
    escapeCSVValue(p.price),
    escapeCSVValue(p.brand?.name),
    escapeCSVValue(p.category?.name),
    escapeCSVValue(p.inventory),
  ]);

  // Prepend UTF-8 BOM for better Excel compatibility
  const bom = '\uFEFF';
  return bom + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        brand: true,
        category: true,
      },
    });

    const csv = generateCSV(products);

    return new Response(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="products.csv"',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('Error exporting products:', error);
    return new Response('Failed to export products', { status: 500 });
  }
}
