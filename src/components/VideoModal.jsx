import React from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

export default function VideoModal({ isOpen, onClose, videoUrl }) {
  if (!isOpen) return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-[1000]"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[90vw] max-w-3xl aspect-video bg-black rounded-lg shadow-xl overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-2xl hover:text-red-500 transition z-10"
        >
          <FaTimes />
        </button>
        <iframe
          src={videoUrl}
          title="KhetiGrow Mission"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="w-full h-full"
        />
      </motion.div>
    </motion.div>,
    document.body
  );
}
