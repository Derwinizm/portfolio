import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface PortfolioItemProps {
  images: string[];
  title: string;
  category: string;
  description: string;
  link?: string;
}

export function PortfolioItem({ images, title, category, description, link }: PortfolioItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <div
        className="group cursor-pointer relative overflow-hidden bg-black rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
        onClick={() => setIsOpen(true)}
      >
        <div className="aspect-[4/3] relative">
          <img
            src={images[0]}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end justify-center p-6">
            <div className="text-center text-white">
              <h3 className="mb-2 text-lg">{title}</h3>
              <p className="text-sm text-gray-300">{category}</p>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={() => {
            setIsOpen(false);
            setCurrentImageIndex(0);
          }}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            onClick={() => {
              setIsOpen(false);
              setCurrentImageIndex(0);
            }}
          >
            <X className="w-8 h-8" />
          </button>

          <div
            className="bg-white rounded-lg max-w-6xl w-full max-h-[95vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-[1.4fr,1fr] gap-10 p-10">
              <div className="flex flex-col gap-4">
                <div className="relative flex items-center justify-center max-h-[70vh]">
                  <img
                    src={images[currentImageIndex]}
                    alt={`${title} - ${currentImageIndex + 1}`}
                    className="w-full h-auto max-h-full object-contain rounded-lg shadow-2xl"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/70 text-white p-2 rounded-full hover:bg-black transition-colors"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/70 text-white p-2 rounded-full hover:bg-black transition-colors"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex(idx);
                        }}
                        className={`flex-shrink-0 w-20 h-20 rounded overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex
                            ? 'border-black'
                            : 'border-gray-300 opacity-50 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-sm text-gray-500 mb-2">{category}</p>
                <h2 className="mb-6">{title}</h2>
                <div className="prose prose-gray mb-6">
                  <p>{description}</p>
                </div>
                {link && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors w-fit"
                  >
                    View Live Project
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
