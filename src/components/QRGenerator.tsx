import { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { Download, Upload, X, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { QRTemplates } from './QRTemplates';
import { QRHistory } from './QRHistory';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface HistoryItem {
  id: string;
  text: string;
  dataUrl: string;
  timestamp: Date;
}

export function QRGenerator() {
  const [text, setText] = useState('https://example.com');
  const [qrSize, setQrSize] = useState(400);
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [logoSize, setLogoSize] = useState(80);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [errorLevel, setErrorLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    generateQR();
  }, [text, qrSize, logoImage, logoSize, fgColor, bgColor, errorLevel]);

  const generateQR = async () => {
    if (!canvasRef.current || !text) return;
    
    try {
      await QRCode.toCanvas(canvasRef.current, text, {
        width: qrSize,
        margin: 2,
        errorCorrectionLevel: errorLevel,
        color: { dark: fgColor, light: bgColor }
      });

      if (logoImage) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          const img = new Image();
          img.onload = () => {
            const x = (qrSize - logoSize) / 2;
            const y = (qrSize - logoSize) / 2;
            ctx.fillStyle = bgColor;
            ctx.fillRect(x - 5, y - 5, logoSize + 10, logoSize + 10);
            ctx.drawImage(img, x, y, logoSize, logoSize);
          };
          img.src = logoImage;
        }
      }
    } catch (err) {
      console.error('QR generation error:', err);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setLogoImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const downloadQR = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `qrcode-${Date.now()}.png`;
    a.click();

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      text,
      dataUrl,
      timestamp: new Date()
    };
    setHistory(prev => [newItem, ...prev].slice(0, 5));
  };

  const downloadFromHistory = (dataUrl: string, text: string) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `qrcode-${text.slice(0, 20)}.png`;
    a.click();
  };

  const deleteFromHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">
        <Card className="p-6 space-y-6">
          <div>
            <Label className="text-base font-semibold">URL or Text Content</Label>
            <Input 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="Enter URL, text, or use a template below" 
              className="mt-2 h-12 text-base"
            />
            <p className="text-xs text-gray-500 mt-1">{text.length} characters</p>
          </div>
          
          <div>
            <Label className="text-base font-semibold">QR Code Size: {qrSize}px</Label>
            <Slider 
              value={[qrSize]} 
              onValueChange={(v) => setQrSize(v[0])} 
              min={200} 
              max={800} 
              step={50} 
              className="mt-3"
            />
          </div>

          <div>
            <Label className="text-base font-semibold">Error Correction Level</Label>
            <Select value={errorLevel} onValueChange={(v: any) => setErrorLevel(v)}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="L">Low (7%)</SelectItem>
                <SelectItem value="M">Medium (15%)</SelectItem>
                <SelectItem value="Q">Quartile (25%)</SelectItem>
                <SelectItem value="H">High (30%)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <Info className="w-3 h-3" /> Higher levels allow more damage but create denser QR codes
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-base font-semibold">Foreground Color</Label>
              <div className="flex gap-2 mt-2">
                <Input 
                  type="color" 
                  value={fgColor} 
                  onChange={(e) => setFgColor(e.target.value)} 
                  className="h-12 w-20"
                />
                <Input 
                  value={fgColor} 
                  onChange={(e) => setFgColor(e.target.value)} 
                  className="h-12 flex-1"
                />
              </div>
            </div>
            <div>
              <Label className="text-base font-semibold">Background Color</Label>
              <div className="flex gap-2 mt-2">
                <Input 
                  type="color" 
                  value={bgColor} 
                  onChange={(e) => setBgColor(e.target.value)} 
                  className="h-12 w-20"
                />
                <Input 
                  value={bgColor} 
                  onChange={(e) => setBgColor(e.target.value)} 
                  className="h-12 flex-1"
                />
              </div>
            </div>
          </div>

          <div>
            <Label className="text-base font-semibold">Center Logo (Optional)</Label>
            {logoImage ? (
              <div className="mt-2 relative inline-block">
                <img src={logoImage} alt="Logo" className="w-24 h-24 rounded border" />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                  onClick={() => setLogoImage(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="mt-2 border-2 border-dashed rounded-lg p-6 text-center hover:border-purple-500 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <Input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleLogoUpload} 
                  className="hidden" 
                  id="logo-upload"
                />
                <Label htmlFor="logo-upload" className="cursor-pointer text-sm text-gray-600">
                  Click to upload or drag and drop
                </Label>
              </div>
            )}
          </div>

          {logoImage && (
            <div>
              <Label className="text-base font-semibold">Logo Size: {logoSize}px</Label>
              <Slider 
                value={[logoSize]} 
                onValueChange={(v) => setLogoSize(v[0])} 
                min={40} 
                max={200} 
                step={10} 
                className="mt-3"
              />
            </div>
          )}
        </Card>

        <div className="flex flex-col items-center justify-center space-y-6">
          <Card className="p-8 bg-white">
            <canvas ref={canvasRef} className="rounded-lg shadow-lg" />
          </Card>
          <Button onClick={downloadQR} size="lg" className="w-full max-w-sm bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            <Download className="mr-2 w-5 h-5" /> Download QR Code
          </Button>
          <p className="text-sm text-gray-500 text-center">
            High resolution PNG • Ready for print and digital use
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <QRTemplates onSelectTemplate={setText} />
      </div>

      {history.length > 0 && (
        <div className="max-w-7xl mx-auto px-6">
          <QRHistory 
            history={history} 
            onDownload={downloadFromHistory}
            onDelete={deleteFromHistory}
          />
        </div>
      )}
    </div>
  );
}

