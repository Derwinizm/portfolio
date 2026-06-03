import { X, Download, Printer } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeImage: string;
}

export function ResumeModal({ isOpen, onClose, resumeImage }: ResumeModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumeImage;
    link.download = 'Derwin_Sierra_Resume.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Derwin Sierra Resume</title>
            <style>
              body { margin: 0; padding: 0; }
              img { width: 100%; height: auto; }
              @media print {
                body { margin: 0; }
                img { max-width: 100%; page-break-inside: avoid; }
              }
            </style>
          </head>
          <body onload="window.print(); window.close();">
            <img src="${resumeImage}" alt="Derwin Sierra Resume" />
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
        onClick={onClose}
      >
        <X className="w-8 h-8" />
      </button>

      <div className="absolute top-4 left-4 flex gap-3 z-10">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print
        </button>
      </div>

      <div
        className="max-w-5xl w-full max-h-[95vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={resumeImage}
          alt="Derwin Sierra Resume"
          className="w-full h-auto rounded-lg shadow-2xl"
        />
      </div>
    </div>
  );
}
