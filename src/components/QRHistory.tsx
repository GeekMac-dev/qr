import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Trash2 } from 'lucide-react';

interface HistoryItem {
  id: string;
  text: string;
  dataUrl: string;
  timestamp: Date;
}

interface QRHistoryProps {
  history: HistoryItem[];
  onDownload: (dataUrl: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function QRHistory({ history, onDownload, onDelete }: QRHistoryProps) {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">Recent QR Codes</h3>
      <div className="space-y-3">
        {history.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex items-center gap-4">
              <img 
                src={item.dataUrl} 
                alt="QR Code" 
                className="w-16 h-16 rounded border"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.text}</p>
                <p className="text-xs text-gray-500">
                  {item.timestamp.toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDownload(item.dataUrl, item.text)}
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDelete(item.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
