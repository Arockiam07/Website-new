const WHATSAPP_HREF = 'https://wa.me/918190066555'

const WHATSAPP_STYLES = `
  .whatsapp-fab {
    position: fixed;
    right: 18px;
    bottom: 18px;
    z-index: 60;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 54px;
    height: 54px;
    border-radius: 9999px;
    background: #25d366;
    color: #ffffff;
    box-shadow:
      0 12px 28px -8px rgba(15, 23, 42, 0.32),
      0 4px 10px -2px rgba(37, 211, 102, 0.38);
    text-decoration: none;
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.2s ease,
      box-shadow 0.22s ease;
    outline: none;
  }

  @media (min-width: 768px) {
    .whatsapp-fab {
      right: 28px;
      bottom: 28px;
      width: 56px;
      height: 56px;
    }
  }

  .whatsapp-fab:hover {
    background: #20bd5a;
    transform: translateY(-2px) scale(1.04);
    box-shadow:
      0 16px 32px -8px rgba(15, 23, 42, 0.38),
      0 6px 14px -2px rgba(37, 211, 102, 0.45);
  }

  .whatsapp-fab:active {
    transform: translateY(0) scale(0.98);
  }

  .whatsapp-fab:focus-visible {
    box-shadow: 0 0 0 3px #ffffff, 0 0 0 5px #0a0a0a;
  }

  @media (prefers-reduced-motion: reduce) {
    .whatsapp-fab {
      transition: none;
    }
  }
`

function WhatsAppButton() {
  return (
    <>
      <style>{WHATSAPP_STYLES}</style>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp at 819 00 66 555"
        title="WhatsApp: 819 00 66 555"
      >
        <svg
          width="27"
          height="27"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42ZM12.07 21.85h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.89-9.92 9.89Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </>
  )
}

export default WhatsAppButton
