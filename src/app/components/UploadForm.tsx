import { useState } from 'react';
import { Upload, X } from 'lucide-react';

interface UploadFormProps {
  onSubmit: (item: {
    image: string;
    title: string;
    category: string;
    description: string;
    isPdf: boolean;
    pdfUrl?: string;
  }) => void;
  onClose: () => void;
}

export function UploadForm({ onSubmit, onClose }: UploadFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');

  const categories = [
    'Print Design',
    'Marketing Collateral',
    'Print Advertising',
    'Medical Education',
    'Brand Campaign',
    'Digital Design',
    'Healthcare Documents',
    'Sales Materials',
    'Creative Development',
    'Clinical Resources',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);

      // Create preview URL for images
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(selectedFile);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !title || !category || !description) {
      alert('Please fill in all fields');
      return;
    }

    const isPdf = file.type === 'application/pdf';
    const reader = new FileReader();

    reader.onloadend = () => {
      onSubmit({
        image: isPdf ? '' : reader.result as string,
        title,
        category,
        description,
        isPdf,
        pdfUrl: isPdf ? reader.result as string : undefined,
      });

      // Reset form
      setTitle('');
      setCategory('');
      setDescription('');
      setFile(null);
      setPreview('');
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2>Add New Portfolio Item</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* File Upload */}
          <div>
            <label className="block text-sm mb-2">Upload File (Image or PDF)</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                {preview ? (
                  <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded" />
                ) : file?.type === 'application/pdf' ? (
                  <div className="text-gray-600">
                    <Upload className="w-12 h-12 mx-auto mb-2" />
                    <p>{file.name}</p>
                  </div>
                ) : (
                  <div className="text-gray-600">
                    <Upload className="w-12 h-12 mx-auto mb-2" />
                    <p>Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-400 mt-1">Images or PDF files</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter project title"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <p className="text-sm text-gray-500 mt-1">Or type a custom category:</p>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black mt-2"
              placeholder="Custom category name"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black min-h-32"
              placeholder="Describe this project..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors"
            >
              Add to Portfolio
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
