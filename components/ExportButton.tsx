'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

function ExportButton() {

  async function handleExport() {

    try {
      // Trigger a direct download from the server endpoint which serves the CSV.
      // We create an anchor and click it so the browser handles the download (and filename via Content-Disposition).
      const a = document.createElement('a');
      a.href = '/api/products/export';
      // Let the server provide the filename via Content-Disposition header.
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Check console for details.');
    } finally {
    }
  }

  return (
    <Button onClick={handleExport} variant="outline">
      <Download className="h-4 w-4 mr-2" />
      Export to CSV
    </Button>
  );
}

export default ExportButton;
