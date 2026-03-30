"use client";

import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phoneNumber = "919842478555"; // Primary number with country code
  const message = "Hello! I'm interested in your chemical products and would like to know more about your starch, gum, and dextrin powder solutions.";
  
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 group-hover:animate-pulse" />
      <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full px-2 py-1 animate-bounce">
        Chat
      </span>
    </button>
  );
}