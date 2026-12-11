import { waLink } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-lg transition hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <svg aria-hidden className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.25.7-1.4 1.3-1.95 1.35-.5.05-1.1.07-1.8-.12a14 14 0 0 1-4.2-2.3 9.6 9.6 0 0 1-2.1-2.9c-.5-1-.45-1.7-.05-2.3.2-.3.5-.6.8-.65h.5c.15 0 .35 0 .5.4l.7 1.7c.05.15.1.3 0 .5l-.3.45-.3.35c-.1.1-.2.25-.1.45a7 7 0 0 0 3.2 2.8c.2.1.35.1.5-.05l.7-.85c.15-.2.3-.15.5-.1l1.6.8c.2.1.35.15.4.25.05.1.05.55-.2 1.25z"/>
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
