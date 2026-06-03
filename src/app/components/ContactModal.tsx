import { X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-md w-full p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
          onClick={onClose}
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="mb-6">Contact</h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Name</p>
            <p className="text-lg">Derwin Sierra</p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">Email</p>
            <p className="text-lg break-all">sierragroup4@gmail.com</p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">Phone</p>
            <p className="text-lg">732.910.9614</p>
          </div>
        </div>
      </div>
    </div>
  );
}
