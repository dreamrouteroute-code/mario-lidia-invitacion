import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery({ images }: { images: string[] }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full px-4">
      {/* Grid of Images: 1 Column on Mobile for beautiful large pictures, 2 Columns on Tablet/Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[280px] md:max-w-md mx-auto">
        {images.map((img, index) => (
          <div
            id={`gallery-item-${index}`}
            key={index}
            onClick={() => setSelectedImage(img)}
            className="group relative aspect-[3/4] bg-brand-bg-secondary rounded-2xl overflow-hidden shadow-sm border border-brand-gold/15 cursor-pointer hover:shadow-md transition-all duration-300"
          >
            <img
              src={img}
              alt={`Galería de novios ${index + 1}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-brand-forest/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="p-2 rounded-full bg-brand-warm-white/95 text-brand-forest shadow-md">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-brand-text-dark/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              id="close-lightbox"
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-brand-warm-white/10 text-brand-warm-white hover:bg-brand-warm-white/20 transition-all cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="max-w-md max-h-[85vh] rounded-2xl overflow-hidden border border-brand-gold/25 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Foto de novios grande"
                referrerPolicy="no-referrer"
                className="w-full max-h-[80vh] object-contain bg-brand-text-dark"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
