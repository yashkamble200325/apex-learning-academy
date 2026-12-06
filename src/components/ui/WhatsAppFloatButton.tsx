import React from 'react';

export const WhatsAppFloatButton: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 group">
      {/* Desktop-only hover tooltip */}
      <span
        role="tooltip"
        className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#172033] text-white text-xs font-medium whitespace-nowrap shadow-md"
      >
        Chat with us on WhatsApp
      </span>

      <a
        href="https://wa.me/919372100780"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Apex Learning Academy on WhatsApp"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B73]"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.558-1.72a12.74 12.74 0 0 0 6.346 1.68h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.715 12.715 0 0 0 16.004 3.2Zm0 23.404h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.892 1.02 1.04-3.794-.252-.402a10.568 10.568 0 0 1-1.622-5.654c0-5.858 4.766-10.624 10.628-10.624 2.838 0 5.506 1.106 7.51 3.112a10.556 10.556 0 0 1 3.112 7.514c0 5.858-4.768 10.624-10.628 10.624Zm5.826-7.958c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.504-.16-.716.16-.212.32-.822 1.038-1.008 1.25-.186.214-.372.24-.69.08-.32-.16-1.348-.496-2.568-1.584-.95-.846-1.59-1.892-1.776-2.21-.186-.32-.02-.492.14-.652.144-.144.32-.372.478-.558.16-.186.212-.32.318-.532.106-.214.054-.4-.026-.56-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546-.186-.01-.398-.01-.61-.01-.212 0-.558.08-.85.4-.292.32-1.114 1.09-1.114 2.656 0 1.566 1.14 3.08 1.3 3.292.16.214 2.244 3.428 5.438 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.134-.292-.214-.612-.374Z" />
        </svg>
      </a>
    </div>
  );
};
