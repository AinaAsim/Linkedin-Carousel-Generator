import React from 'react';
import * as DevIcons from 'developer-icons';
import * as LucideIcons from 'lucide-react';

// Vibrant Real Brand Colors for Custom SVG Logos
const TECH_SVG_LOGOS = {
  WhatsApp: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#25D366">
      <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.758.459 3.474 1.33 4.982l-1.413 5.163 5.286-1.387c1.455.796 3.1 1.216 4.786 1.216 5.507 0 9.99-4.478 9.99-9.984 0-5.506-4.483-9.984-9.99-9.984zm5.793 14.152c-.244.688-1.428 1.314-1.97 1.365-.54.05-1.246.223-3.673-.778-3.111-1.282-5.111-4.437-5.267-4.644-.155-.207-1.267-1.69-1.267-3.223 0-1.532.8-2.287 1.085-2.6.286-.312.624-.39.832-.39.208 0 .416.002.597.01.196.008.46-.074.72.55.26.624.884 2.158.962 2.314.078.156.13.338.026.546-.104.208-.156.338-.312.52-.156.182-.328.406-.468.546-.156.156-.319.325-.137.637.182.312.808 1.334 1.734 2.159 1.192 1.06 2.197 1.388 2.509 1.544.312.156.494.13.676-.078.182-.208.78-.91.988-1.222.208-.312.416-.26.69-.156.273.104 1.742.82 2.043.969.301.15.503.224.577.35.074.127.074.733-.17 1.421z"/>
    </svg>
  ),
  OpenAI: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#10A37F">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0813 4.779-2.7582a.7932.7932 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4952 4.4952zm-8.8105-4.2982a4.4707 4.4707 0 0 1-.5355-3.0037l.142.0858 4.7838 2.7582a.798.798 0 0 0 .7879 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0616L10.61 19.805a4.5045 4.5045 0 0 1-6.1606-1.674zM2.5186 9.4215a4.466 4.466 0 0 1 2.3456-1.9676v5.6726a.7885.7885 0 0 0 .3927.6813l5.8333 3.3686-2.02 1.1685a.0758.0758 0 0 1-.0711 0L4.1608 15.741a4.5045 4.5045 0 0 1-1.6422-6.3195z"/>
    </svg>
  ),
  GoogleAnalytics: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#F9AB00">
      <path d="M22.5 20.5h-21c-.8 0-1.5-.7-1.5-1.5V5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v12.5h18c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5zM6 15c-.8 0-1.5-.7-1.5-1.5v-3c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v3c0 .8-.7 1.5-1.5 1.5zm6 0c-.8 0-1.5-.7-1.5-1.5v-7c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v7c0 .8-.7 1.5-1.5 1.5zm6 0c-.8 0-1.5-.7-1.5-1.5V4.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v9c0 .8-.7 1.5-1.5 1.5z"/>
    </svg>
  ),
  SEMrush: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF642D">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
  ),
  Ahrefs: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#0062FF">
      <path d="M12 2L2 22h20L12 2zm0 5l6.5 13h-13L12 7z"/>
    </svg>
  ),
  GoogleAds: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#4285F4">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 14.5l-4-4 1.41-1.41L11 13.67l6.59-6.59L19 8.5l-8 8z"/>
    </svg>
  ),
  MetaAds: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#0668E1">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
  ),
  Canva: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#00C4CC">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
    </svg>
  ),
  Hotjar: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF3C00">
      <path d="M12 2c-1.1 0-2 .9-2 2v6H4c-1.1 0-2 .9-2 2s.9 2 2 2h6v6c0 1.1.9 2 2 2s2-.9 2-2v-6h6c1.1 0 2-.9 2-2s-.9-2-2-2h-6V4c0-1.1-.9-2-2-2z"/>
    </svg>
  ),
  Mixpanel: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#7856FF">
      <circle cx="6" cy="12" r="4" />
      <circle cx="18" cy="12" r="4" />
    </svg>
  ),
  PostHog: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#F54E00">
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z"/>
    </svg>
  ),
  Mailchimp: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FFE01B">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
    </svg>
  ),
  ConvertKit: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF7A85">
      <path d="M12 2L2 12h20L12 2zm0 5l6.5 10h-13L12 7z"/>
    </svg>
  ),
  Klaviyo: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#241A17">
      <path d="M3 3h18v18H3V3zm4 4v10h2V7H7zm8 0l-4 5 4 5h3l-4-5 4-5h-3z"/>
    </svg>
  ),
  Buffer: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#231F20">
      <path d="M12 2L2 7l10 5 10-5-10-5zm0 8L4 14l8 5 8-5-8-4zm0 6l-8 4 8 4 8-4-8-4z"/>
    </svg>
  ),
  Hootsuite: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#241A17">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="9" cy="10" r="2" fill="#FFF"/>
      <circle cx="15" cy="10" r="2" fill="#FFF"/>
    </svg>
  ),
  Odoo: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#714B67">
      <path d="M6 12a6 6 0 1 1 12 0 6 6 0 0 1-12 0zm3.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0z"/>
    </svg>
  ),
  HubSpot: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF7A59">
      <path d="M18.8 9.4V6.2h-2.1v2.1c-.6-.4-1.3-.6-2.1-.6-2.1 0-3.8 1.7-3.8 3.8 0 .8.2 1.5.6 2.1l-6.2 6.2c-.4-.1-.8-.2-1.2-.2-2.1 0-3.8 1.7-3.8 3.8s1.7 3.8 3.8 3.8 3.8-1.7 3.8-3.8c0-.4-.1-.8-.2-1.2l6.2-6.2c.6.4 1.3.6 2.1.6 2.1 0 3.8-1.7 3.8-3.8.1-.8-.1-1.5-.5-2.1l2.1-2.1h2.1V9.4h-2.6z"/>
    </svg>
  ),
  Salesforce: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#00A1E0">
      <path d="M16.4 8.7c.6-.7 1-1.6 1-2.6 0-2.3-1.8-4.1-4.1-4.1-1.3 0-2.5.6-3.2 1.6C9.5 2.7 8.3 2 7 2 4.2 2 2 4.2 2 7c0 .5.1 1 .2 1.4C.9 9.3 0 10.8 0 12.5 0 15.5 2.5 18 5.5 18h13c2.5 0 4.5-2 4.5-4.5 0-2.2-1.6-4.1-3.6-4.8z"/>
    </svg>
  ),
  Zoho: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#E42526">
      <path d="M2 4h20v16H2V4zm3 3v10h4V7H5zm5 0v10h4V7h-4zm5 0v10h4V7h-4z"/>
    </svg>
  ),
  Zendesk: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#03363D">
      <path d="M12 2L2 12h7v10l10-10h-7V2z"/>
    </svg>
  ),
  Zapier: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF4F00">
      <path d="M13 2L3 14h7v8l10-12h-7V2z"/>
    </svg>
  ),
  Stripe: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#635BFF">
      <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C17.653.757 15.016.1 12.398.1 6.837.1 2.943 3.03 2.943 7.8c0 6.645 9.07 6.945 9.07 10.518 0 .993-.83 1.488-2.25 1.488-2.474 0-5.385-1.121-7.29-2.186l-.95 5.618c2.25 1.157 5.467 1.838 8.44 1.838 5.86 0 9.948-2.88 9.948-7.852 0-7.275-9.15-7.395-9.15-10.668z"/>
    </svg>
  ),
  Shopify: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#96BF48">
      <path d="M15.34 3.96c0 .48-.22.95-.59 1.25-.49.4-.95.8-1.45 1.2-.28.22-.64.33-.99.33H8.38c-.35 0-.71-.11-.99-.33L5.94 5.21c-.37-.3-.59-.77-.59-1.25V2h10v1.96zM18 7.5v12.5c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V7.5h12z"/>
    </svg>
  ),
  Netflix: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#E50914">
      <path d="M5.398 0v24h4.15V13.882L14.453 24h4.15V0h-4.15v10.118L9.547 0h-4.15z"/>
    </svg>
  ),
  Spotify: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#1DB954">
      <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.341c-.218.358-.684.474-1.042.256-2.859-1.748-6.459-2.143-10.7-1.173-.404.092-.811-.161-.904-.564-.092-.403.161-.81.564-.903 4.636-1.06 8.608-.601 11.825 1.362.358.218.474.685.257 1.022zm1.474-3.277c-.274.446-.86.588-1.306.314-3.272-2.011-8.26-2.595-12.13-1.421-.497.15-1.024-.135-1.175-.632-.15-.497.135-1.024.633-1.175 4.417-1.34 9.908-.688 13.664 1.62.446.274.588.86.314 1.294zm.127-3.414C15.228 8.44 9.1 8.232 5.565 9.306c-.611.185-1.258-.166-1.443-.777-.184-.611.166-1.257.777-1.442 4.058-1.232 10.826-1.002 15.023 1.488.55.326.735 1.037.409 1.587-.326.549-1.037.734-1.586.408z"/>
    </svg>
  ),
  YouTube: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF0000">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  Twitch: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#9146FF">
      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/>
    </svg>
  ),
  Kick: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#53FC18">
      <path d="M3 3h5v6h2l3-6h6l-5 8 5 10h-6l-3-7h-2v7H3V3z"/>
    </svg>
  ),
  Loom: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#625DF5">
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
    </svg>
  ),
  Zoom: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#2D8CFF">
      <path d="M4.5 4.5h10.5c.83 0 1.5.67 1.5 1.5v7.5l4.5 3.38V7.12L16.5 10.5V6c0-1.66-1.34-3-3-3H4.5c-1.66 0-3 1.34-3 3v12c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3v-4.5l-4.5 3.38V12c0-.83-.67-1.5-1.5-1.5H4.5v-6z"/>
    </svg>
  ),
  GoogleMeet: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#00897B">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l7 4.5-7 4.5z"/>
    </svg>
  ),
  Vimeo: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#1AB7EA">
      <path d="M22.396 7.161c-.093 2.026-1.507 4.8-4.245 8.32-2.817 3.633-5.201 5.449-7.154 5.449-1.21 0-2.234-.116-3.072-3.486l-1.674-6.14C5.64 8.8 4.966 8.05 4.23 8.05c-.186 0-.837.395-1.953 1.186L1.14 7.842c1.163-1.023 2.302-2.046 3.418-3.07 1.535-1.348 2.674-2.046 3.418-2.093 1.767-.14 2.86.977 3.279 3.348.465 2.651.79 4.279.977 4.884.558 2.511 1.163 3.767 1.814 3.767.511 0 1.256-.814 2.232-2.441.977-1.628 1.488-2.837 1.535-3.628.093-1.302-.372-1.953-1.395-1.953-.465 0-.977.116-1.535.349 1.023-3.348 2.977-4.976 5.86-4.883 2.139.046 3.116 1.488 2.93 4.336z"/>
    </svg>
  ),
  LinkedIn: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#0A66C2">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
    </svg>
  ),
  Twitter: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#1DA1F2">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Instagram: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#E4405F">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  Facebook: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  ),
  ProductHunt: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#DA552F">
      <path d="M13.604 8.4h-3.405v3.6h3.405c.995 0 1.801-.806 1.801-1.8s-.806-1.8-1.801-1.8zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.604 14.4h-3.405V18H7.799V6h5.805c2.983 0 5.401 2.418 5.401 5.4 0 2.981-2.418 5-5.401 5z"/>
    </svg>
  ),
  Substack: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF6719">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
    </svg>
  ),
  Llama: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#0467DF">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 13v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  ),
  Ollama: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#241A17">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" fill="#FFF" />
    </svg>
  ),
  Mistral: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#FF7000">
      <path d="M3 3h4v18H3V3zm7 0h4v18h-4V3zm7 0h4v18h-4V3z"/>
    </svg>
  ),
  Groq: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#F05A28">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  ),
  Cohere: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#39594D">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 14a4 4 0 110-8 4 4 0 010 8z"/>
    </svg>
  ),
  Perplexity: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#22B8CF">
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.8L18 8v8l-6 3.75L6 16V8l6-3.2z"/>
    </svg>
  ),
  LangChain: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#1C3C3C">
      <path d="M12 2a4 4 0 0 0-4 4v2H6a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4h2v2a4 4 0 0 0 4 4h2a4 4 0 0 0 4-4v-2h2a4 4 0 0 0 4-4v-2a4 4 0 0 0-4-4h-2V6a4 4 0 0 0-4-4h-2z"/>
    </svg>
  ),
  Pinecone: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="#22C55E">
      <path d="M12 2L4 10h5v12h6V10h5L12 2z"/>
    </svg>
  )
};

// New Premium Conceptual Icons set for AI & Business Automation
export const CONCEPT_SVG_ICONS = {
  AiAgent: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="7" width="14" height="12" rx="3" />
      <line x1="12" y1="2" x2="12" y2="7" />
      <circle cx="12" cy="2" r="1.5" fill={props.color || "currentColor"} />
      <circle cx="9" cy="11.5" r="1.2" fill={props.color || "currentColor"} />
      <circle cx="15" cy="11.5" r="1.2" fill={props.color || "currentColor"} />
      <line x1="9.5" y1="15" x2="14.5" y2="15" />
      <path d="M2 13h3M19 13h3" />
      <path d="M19 3l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill={props.color || "currentColor"} stroke="none" />
    </svg>
  ),
  AiRobot: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="16" height="13" rx="3" />
      <path d="M9 10h6v3H9z" />
      <line x1="12" y1="2" x2="12" y2="6" />
      <circle cx="12" cy="2" r="1.5" fill={props.color || "currentColor"} />
      <path d="M8 16h8" />
    </svg>
  ),
  Brain: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 4a4.5 4.5 0 0 1 5 0 4.5 4.5 0 0 1 4.5 4.5c0 1.2-.5 2.4-1.3 3.2a4.5 4.5 0 0 1 .8 7.3A4.5 4.5 0 0 1 14 20a4.5 4.5 0 0 1-4 0 4.5 4.5 0 0 1-4.5-1 4.5 4.5 0 0 1 .8-7.3A4.5 4.5 0 0 1 5 8.5 4.5 4.5 0 0 1 9.5 4z" />
      <path d="M12 6.5v13" />
      <path d="M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
    </svg>
  ),
  Intelligence: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0-6 6c0 2.2 1.2 4.2 3 5.3V17a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2.7c1.8-1.1 3-3.1 3-5.3a6 6 0 0 0-6-6z" />
      <line x1="10" y1="21" x2="14" y2="21" />
      <path d="M12 8v3M10 10h4" />
    </svg>
  ),
  Workflow: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="3" width="6" height="6" rx="1.5" />
      <rect x="9" y="15" width="6" height="6" rx="1.5" />
      <path d="M9 6h6M6 9v3a3 3 0 0 0 3 3h0M18 9v3a3 3 0 0 1-3 3h0" />
    </svg>
  ),
  Automation: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 2v6h-6" />
      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l.73-1.19" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 7v2M12 15v2M7 12H5M19 12h-2" />
    </svg>
  ),
  Gears: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="3" />
      <path d="M9 3v2M9 13v2M3 9h2M13 9h2M4.8 4.8l1.4 1.4M11.8 11.8l1.4 1.4M4.8 13.2l1.4-1.4M11.8 6.2l1.4-1.4" />
      <circle cx="17" cy="17" r="2" />
      <path d="M17 13v1M17 20v1M13 17h1M20 17h1" />
    </svg>
  ),
  Api: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 8L3 12l4 4M17 8l4 4-4 4" />
      <line x1="10" y1="12" x2="14" y2="12" />
      <circle cx="10" cy="12" r="1.5" fill={props.color || "currentColor"} />
      <circle cx="14" cy="12" r="1.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  Webhook: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6a4 4 0 0 0-8 0v7a3 3 0 0 1-6 0" />
      <circle cx="18" cy="6" r="2.5" />
      <polyline points="9 16 12 19 9 22" />
    </svg>
  ),
  Integration: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="12" cy="18" r="3" />
      <line x1="9" y1="6" x2="15" y2="6" />
      <line x1="7.5" y1="8.5" x2="10.5" y2="15.5" />
      <line x1="16.5" y1="8.5" x2="13.5" y2="15.5" />
    </svg>
  ),
  Database: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  ),
  Server: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
      <line x1="7" y1="17" x2="7.01" y2="17" />
      <line x1="11" y1="7" x2="17" y2="7" />
      <line x1="11" y1="17" x2="17" y2="17" />
    </svg>
  ),
  Cloud: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H6a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 17 8a4.5 4.5 0 0 1 .5 9z" />
      <polyline points="12 11 12 16" />
      <polyline points="9 13 12 10 15 13" />
    </svg>
  ),
  LeadFunnel: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
      <circle cx="12" cy="8" r="1.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  LeadQualification: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="4" />
      <path d="M2 20c0-3.3 3.1-6 7-6" />
      <circle cx="18" cy="15" r="4" />
      <polyline points="16 15 17.5 16.5 20 13.5" />
    </svg>
  ),
  HotLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="3.5" />
      <path d="M2 20c0-3.3 2.7-6 6-6" />
      <path d="M17 7c0 3-1.8 4.5-1.8 6.5 0 1.8 1.3 3.2 3.1 3.2s3.1-1.4 3.1-3.2c0-3.6-2.4-4.5-2.4-6.5z" fill={props.color || "currentColor"} />
    </svg>
  ),
  ColdLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="3.5" />
      <path d="M2 20c0-3.3 2.7-6 6-6" />
      <line x1="18" y1="10" x2="18" y2="18" />
      <line x1="14" y1="14" x2="22" y2="14" />
      <line x1="15" y1="11" x2="21" y2="17" />
      <line x1="15" y1="17" x2="21" y2="11" />
    </svg>
  ),
  LeadMagnet: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3v6a6 6 0 0 0 12 0V3h-4v6a2 2 0 0 1-4 0V3H6z" />
      <path d="M4 17l2-2M20 17l-2-2M12 19v3" />
      <circle cx="12" cy="22" r="1" fill={props.color || "currentColor"} />
    </svg>
  ),
  FollowUp: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6A8.38 8.38 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8.5z" />
      <polyline points="10 9 14 12 10 15" />
      <path d="M14 12H8" />
    </svg>
  ),
  MissedCall: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      <polyline points="16 2 22 8" />
      <line x1="22" y1="2" x2="16" y2="8" />
    </svg>
  ),
  UnansweredMessage: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  AppointmentConfirmed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <polyline points="9 16 11 18 15 14" />
    </svg>
  ),
  DealWon: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
      <path d="M6 3v7a6 6 0 0 0 12 0V3" />
      <line x1="12" y1="16" x2="12" y2="20" />
      <line x1="8" y1="20" x2="16" y2="20" />
      <polygon points="12 6 13 8 15 8 13.5 9.5 14 11.5 12 10.2 10 11.5 10.5 9.5 9 8 11 8 12 6" fill={props.color || "currentColor"} />
    </svg>
  ),
  DealLost: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
  SalesPipeline: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="5" height="14" rx="1" />
      <rect x="9" y="5" width="5" height="14" rx="1" />
      <rect x="16" y="5" width="5" height="14" rx="1" />
      <path d="M4.5 12h15" />
      <polyline points="16 9 19 12 16 15" />
    </svg>
  ),
  MoneyLeak: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="6" />
      <path d="M12 6v6M10.5 7.5h3a1.2 1.2 0 0 1 0 2.4h-3a1.2 1.2 0 0 0 0 2.4h3" />
      <path d="M12 16v3M8 17.5l-1 2M16 17.5l1 2" />
    </svg>
  ),
  TimeWasted: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </svg>
  ),
  ManualWork: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11l-5-5L3 16v5h5l10-10zM14 6l4 4" />
      <line x1="3" y1="21" x2="21" y2="21" />
    </svg>
  ),
  RepetitiveTask: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="8" width="8" height="8" rx="1.5" />
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <polyline points="3 3 3 8 8 8" />
      <path d="M3 12a9 9 0 0 0 15 6.7l3-2.7" />
      <polyline points="21 21 21 16 16 16" />
    </svg>
  ),
  Bottleneck: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12v4l-4 4v8h-4v-8L6 7V3z" />
      <polyline points="2 13 5 13" />
      <polyline points="22 13 19 13" />
    </svg>
  ),
  HumanError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <circle cx="12" cy="10" r="2" />
      <path d="M9.5 17c0-1.5 1.1-2.5 2.5-2.5s2.5 1 2.5 2.5" />
    </svg>
  ),
  NotificationOverload: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <circle cx="18" cy="5" r="3.5" fill={props.color || "currentColor"} stroke="none" />
      <text x="18" y="7" fontSize="6" fill="#FFF" textAnchor="middle" fontWeight="bold">!</text>
    </svg>
  ),
  InstantResponse: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6A8.38 8.38 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8.5z" />
      <polygon points="13 7 9 12 12 12 11 16 15 11 12 11 13 7" fill={props.color || "currentColor"} />
    </svg>
  ),
  Automation247: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 6 12 12 16 12" />
      <path d="M19 12a7 7 0 1 1-2.1-5" />
      <polyline points="19 3 19 7 15 7" />
    </svg>
  ),
  TimeSaved: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 14" />
      <path d="M16 3l4 4M20 3v4h-4" />
    </svg>
  ),
  MoneySaved: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 9A7 7 0 0 0 5 9c0 4 3 7 7 7s7-3 7-7z" />
      <circle cx="15" cy="8" r="1" fill={props.color || "currentColor"} />
      <line x1="9" y1="16" x2="9" y2="19" />
      <line x1="15" y1="16" x2="15" y2="19" />
      <line x1="10" y1="4" x2="14" y2="4" />
    </svg>
  ),
  Roi: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
      <path d="M3 17l6-6 4 4 7-8" />
      <polyline points="16 7 20 7 20 11" />
    </svg>
  ),
  Conversion: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16l-5 6v5l-6 3V10L4 4z" />
      <path d="M12 18v4" />
      <polyline points="9 20 12 23 15 20" />
    </svg>
  ),
  CustomerRetention: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      <path d="M3 9a9 9 0 0 1 18 0" />
      <polyline points="18 5 21 9 17 11" />
    </svg>
  ),
  RecurringRevenue: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 7v10M9.5 9h4.5a1.5 1.5 0 0 1 0 3H10a1.5 1.5 0 0 0 0 3h4.5" />
      <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8" />
      <polyline points="21 3 21 8 16 8" />
    </svg>
  ),
  BeforeVsAfter: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <path d="M6 9l4 4M10 9l-4 4" />
      <polyline points="14 11 16 13 20 9" />
    </svg>
  ),
  ProblemSolution: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19.5 12.5A2.5 2.5 0 0 1 17 10V5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2.5 2.5 2.5 2.5 0 0 1-5 0A2.5 2.5 0 0 0 0 7.5v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2.5-2.5 2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 0 2.5 2.5h2.5" />
      <polyline points="12 14 14.5 16.5 19 12" />
    </svg>
  ),
  BusinessGrowth: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71.79-1.81.79-1.81l-1.98-1.98s-1.1.08-1.81.79z" />
      <path d="M15 8s-4 4-7 7l4 4c3-3 7-7 7-7s-1-4-4-4z" />
      <path d="M18 3l3 3-4.5 4.5" />
    </svg>
  ),
  Efficiency: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M19.07 4.93A10 10 0 0 0 2.34 14.88" />
      <path d="M14 10l4-4" />
    </svg>
  ),
  Productivity: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 8h10M7 12h6M7 16h4" />
      <path d="M18 13l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill={props.color || "currentColor"} stroke="none" />
    </svg>
  ),
  AiHumanCollab: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="7" r="3" />
      <path d="M2 18c0-2.8 2.2-5 5-5h2" />
      <rect x="15" y="4" width="6" height="6" rx="1.5" />
      <path d="M22 18c0-2.8-2.2-5-5-5h-2" />
      <path d="M9 13l3 3 3-3" />
    </svg>
  ),
  VoiceAi: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <path d="M21 8a9 9 0 0 1 0 8M3 8a9 9 0 0 0 0 8" />
    </svg>
  ),
  AiChatbot: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="14" rx="3" />
      <path d="M7 17l-3 4v-4" />
      <circle cx="9" cy="10" r="1.2" fill={props.color || "currentColor"} />
      <circle cx="15" cy="10" r="1.2" fill={props.color || "currentColor"} />
      <line x1="9.5" y1="13.5" x2="14.5" y2="13.5" />
    </svg>
  ),
  AiDecisionMaking: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3" />
      <path d="M12 8v4M12 12L6 17M12 12l6 5" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </svg>
  ),
  DataProcessing: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <line x1="9" y1="2" x2="9" y2="6" />
      <line x1="15" y1="2" x2="15" y2="6" />
      <line x1="9" y1="18" x2="9" y2="22" />
      <line x1="15" y1="18" x2="15" y2="22" />
      <line x1="2" y1="9" x2="6" y2="9" />
      <line x1="2" y1="15" x2="6" y2="15" />
      <line x1="18" y1="9" x2="22" y2="9" />
      <line x1="18" y1="15" x2="22" y2="15" />
    </svg>
  ),
  Trigger: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill={props.color || "currentColor"} />
    </svg>
  ),
  ConditionalLogic: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 3 20 11 12 19 4 11" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="20" y1="11" x2="23" y2="11" />
      <line x1="4" y1="11" x2="1" y2="11" />
    </svg>
  ),
  AutomationLoop: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 12c-2-2.5-4-4-7-4a5 5 0 0 0 0 10c3 0 5-1.5 7-4zm0 0c2 2.5 4 4 7 4a5 5 0 0 0 0-10c-3 0-5 1.5-7 4z" />
      <polyline points="16 7 19 7 19 10" />
    </svg>
  ),

  // Data Problems
  MissingData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6v12a2 2 0 0 0 2 2h12" strokeDasharray="3 3" />
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3" />
      <line x1="12" y1="11" x2="12" y2="15" />
      <circle cx="12" cy="18" r="0.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  InvalidData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <circle cx="18" cy="15" r="4.5" fill="none" />
      <line x1="16" y1="13" x2="20" y2="17" />
      <line x1="20" y1="13" x2="16" y2="17" />
    </svg>
  ),
  DuplicateData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="11" height="13" rx="2" />
      <rect x="10" y="8" width="11" height="13" rx="2" fill="none" />
      <path d="M14 12h3M17 12l-2-2M17 12l-2 2" />
    </svg>
  ),
  IncompleteData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3" />
      <path d="M20 5v5" strokeDasharray="2 2" />
    </svg>
  ),
  IncorrectData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="7" y1="7" x2="17" y2="17" />
    </svg>
  ),
  OutdatedData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="14" height="16" rx="2" />
      <circle cx="17" cy="16" r="5" />
      <polyline points="17 14 17 16 19 16" />
    </svg>
  ),
  CorruptedData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v6l-4 2 4 2v6H4v-6l4-2-4-2V4z" />
      <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="2 2" />
    </svg>
  ),
  EmptyData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" strokeDasharray="3 3" />
      <line x1="9" y1="12" x2="15" y2="12" strokeDasharray="2 2" />
    </svg>
  ),
  InconsistentData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h18M3 12h18M3 17h18" />
      <path d="M7 5v4M13 10v4M17 15v4" strokeWidth="2.5" />
    </svg>
  ),
  UnverifiedData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <circle cx="12" cy="12" r="4" />
      <text x="12" y="14.5" fontSize="7" textAnchor="middle" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">?</text>
    </svg>
  ),
  UnstructuredData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="5" r="2" />
      <circle cx="18" cy="7" r="2" />
      <circle cx="11" cy="17" r="2" />
      <circle cx="19" cy="19" r="2" />
      <line x1="6.8" y1="5.6" x2="16.2" y2="6.4" strokeDasharray="2 2" />
      <line x1="12.2" y1="15.2" x2="17.8" y2="8.8" strokeDasharray="2 2" />
    </svg>
  ),
  ConflictingData: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 10l4-3v6z" fill={props.color || "currentColor"} />
      <path d="M17 14l-4-3v6z" fill={props.color || "currentColor"} />
      <line x1="7" y1="10" x2="17" y2="10" />
      <line x1="7" y1="14" x2="17" y2="14" />
    </svg>
  ),
  DataMismatch: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h6a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3h4" />
      <path d="M4 18h6a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3h4" />
      <polyline points="18 4 21 6 18 8" />
      <polyline points="18 16 21 18 18 20" />
    </svg>
  ),
  DataError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M12 9v5M12 17h.01" strokeWidth="2.5" />
    </svg>
  ),
  DataLoss: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3" />
      <path d="M16 12l5-5M21 7v4M21 7h-4" />
    </svg>
  ),
  DataSyncFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <polyline points="3 3 3 8 8 8" />
      <path d="M3 12a9 9 0 0 0 15 6.7l3-2.7" />
      <polyline points="21 21 21 16 16 16" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  ),

  // Automation / Workflow Problems
  AutomationFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  ),
  WorkflowError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="3" width="6" height="6" rx="1.5" />
      <rect x="9" y="15" width="6" height="6" rx="1.5" />
      <path d="M9 6h6M6 9v3a3 3 0 0 0 3 3h0M18 9v3a3 3 0 0 1-3 3h0" />
      <circle cx="18" cy="18" r="4" fill="none" />
      <line x1="18" y1="16" x2="18" y2="18" />
      <line x1="18" y1="20" x2="18.01" y2="20" />
    </svg>
  ),
  BrokenWorkflow: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="15" width="6" height="6" rx="1.5" />
      <line x1="6" y1="9" x2="6" y2="13" />
      <line x1="18" y1="9" x2="18" y2="15" strokeDasharray="2 2" />
      <line x1="10" y1="11" x2="14" y2="15" />
      <line x1="14" y1="11" x2="10" y2="15" />
    </svg>
  ),
  FailedTrigger: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 7 12 12 12 9 22 17 10 12 10 13 2" />
      <line x1="4" y1="4" x2="20" y2="20" />
    </svg>
  ),
  TriggerNotFiring: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" opacity="0.4" />
      <circle cx="12" cy="12" r="9" />
      <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
    </svg>
  ),
  FailedIntegration: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="12" x2="10" y2="12" />
      <line x1="14" y1="12" x2="18" y2="12" />
      <circle cx="4" cy="12" r="2" />
      <circle cx="20" cy="12" r="2" />
      <line x1="11" y1="9" x2="13" y2="15" />
      <line x1="13" y1="9" x2="11" y2="15" />
    </svg>
  ),
  ConnectionLost: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0" />
      <circle cx="12" cy="20" r="0.5" fill={props.color || "currentColor"} />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  ),
  ApiError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 8L3 12l4 4M17 8l4 4-4 4" />
      <line x1="10" y1="9" x2="14" y2="15" />
      <line x1="14" y1="9" x2="10" y2="15" />
    </svg>
  ),
  WebhookFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6a4 4 0 0 0-8 0v7a3 3 0 0 1-6 0" />
      <circle cx="18" cy="6" r="2.5" />
      <line x1="14" y1="14" x2="20" y2="20" />
      <line x1="20" y1="14" x2="14" y2="20" />
    </svg>
  ),
  SyncFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 2v6h-6" />
      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l.73-1.19" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  ),
  PermissionDenied: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      <circle cx="12" cy="16" r="1.5" fill={props.color || "currentColor"} />
      <line x1="3" y1="3" x2="21" y2="21" />
    </svg>
  ),
  AccessDenied: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15l6-6M9 9l6 6" />
    </svg>
  ),
  AuthenticationFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="4" />
      <path d="M3 21v-2a4 4 0 0 1 4-4h4" />
      <rect x="14" y="12" width="8" height="9" rx="2" />
      <path d="M16 12V9a2 2 0 0 1 4 0v3" />
    </svg>
  ),
  SystemOffline: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
      <line x1="12" y1="2" x2="12" y2="12" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  ),
  ServiceUnavailable: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
      <line x1="7" y1="17" x2="7.01" y2="17" />
      <path d="M15 6l4 4M19 6l-4 4M15 16l4 4M19 16l-4 4" />
    </svg>
  ),
  Timeout: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 6 12 12 15 15" />
      <path d="M19 19l2 2" />
    </svg>
  ),
  ProcessingError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <line x1="9" y1="2" x2="9" y2="6" />
      <line x1="15" y1="2" x2="15" y2="6" />
      <line x1="9" y1="18" x2="9" y2="22" />
      <line x1="15" y1="18" x2="15" y2="22" />
      <line x1="10" y1="10" x2="14" y2="14" />
      <line x1="14" y1="10" x2="10" y2="14" />
    </svg>
  ),
  TaskFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="14" y2="14" />
      <path d="M17 15l4 4M21 15l-4 4" />
    </svg>
  ),
  ActionFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3" />
      <line x1="10" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="10" y2="15" />
    </svg>
  ),
  WorkflowPaused: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="3" width="6" height="6" rx="1.5" />
      <rect x="9" y="15" width="6" height="6" rx="1.5" />
      <path d="M9 6h6M6 9v3a3 3 0 0 0 3 3h0M18 9v3a3 3 0 0 1-3 3h0" />
      <rect x="10" y="17" width="1.5" height="4" fill={props.color || "currentColor"} />
      <rect x="12.5" y="17" width="1.5" height="4" fill={props.color || "currentColor"} />
    </svg>
  ),
  WorkflowStuck: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="15" width="6" height="6" rx="1.5" />
      <path d="M6 9v6h6" />
      <rect x="10" y="13" width="6" height="5" rx="1" />
      <path d="M11 13V11a2 2 0 0 1 4 0v2" />
    </svg>
  ),
  InfiniteLoop: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 12c-2-2.5-4-4-7-4a5 5 0 0 0 0 10c3 0 5-1.5 7-4zm0 0c2 2.5 4 4 7 4a5 5 0 0 0 0-10c-3 0-5 1.5-7 4z" />
      <circle cx="12" cy="12" r="2.5" fill="none" />
      <line x1="12" y1="10.5" x2="12" y2="12" />
      <circle cx="12" cy="13.2" r="0.4" fill={props.color || "currentColor"} />
    </svg>
  ),
  MissingStep: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="9" width="5" height="6" rx="1" />
      <rect x="16" y="9" width="5" height="6" rx="1" />
      <line x1="8" y1="12" x2="11" y2="12" />
      <line x1="13" y1="12" x2="16" y2="12" />
      <circle cx="12" cy="12" r="2" strokeDasharray="1 1" />
      <text x="12" y="14" fontSize="5" textAnchor="middle" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">?</text>
    </svg>
  ),
  WrongStep: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="9" width="5" height="6" rx="1" />
      <rect x="16" y="9" width="5" height="6" rx="1" />
      <path d="M8 12h8" />
      <line x1="10" y1="10" x2="14" y2="14" />
      <line x1="14" y1="10" x2="10" y2="14" />
    </svg>
  ),
  ConfigurationError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      <line x1="18" y1="14" x2="18" y2="18" />
      <circle cx="18" cy="20" r="0.5" fill={props.color || "currentColor"} />
    </svg>
  ),

  // CRM / Lead Problems
  DuplicateLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="7" r="3" />
      <path d="M2 17c0-2.5 2-4.5 4.5-4.5h2" />
      <circle cx="16" cy="10" r="3" />
      <path d="M11 20c0-2.5 2-4.5 4.5-4.5h2" />
    </svg>
  ),
  MissingLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="3.5" strokeDasharray="2 2" />
      <path d="M3 19c0-3 2.5-5.5 6-5.5" strokeDasharray="2 2" />
      <text x="18" y="16" fontSize="10" textAnchor="middle" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">?</text>
    </svg>
  ),
  InvalidLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="3.5" />
      <path d="M3 19c0-3 2.5-5.5 6-5.5" />
      <line x1="15" y1="13" x2="21" y2="19" />
      <line x1="21" y1="13" x2="15" y2="19" />
    </svg>
  ),
  UnqualifiedLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
      <circle cx="12" cy="11" r="3" />
      <line x1="10" y1="9" x2="14" y2="13" />
    </svg>
  ),
  UnassignedLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="3.5" />
      <path d="M3 19c0-3 2.5-5.5 6-5.5" />
      <path d="M15 15h6M18 12v6" strokeDasharray="2 2" />
    </svg>
  ),
  LeadNotFollowedUp: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="7" r="3" />
      <path d="M3 19c0-2.5 2-4.5 4.5-4.5" />
      <circle cx="17" cy="15" r="5" />
      <polyline points="17 12 17 15 19 15" />
    </svg>
  ),
  LeadGoingCold: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="7" r="3" />
      <path d="M2 19c0-2.5 2-4.5 4.5-4.5" />
      <path d="M17 11v8M13 15h8M14 12l6 6M14 18l6-6" opacity="0.7" />
    </svg>
  ),
  LostLead: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h18l-7 8v2" />
      <circle cx="16" cy="20" r="3" />
      <path d="M16 23c-2 0-3.5-1-3.5-2.5" />
    </svg>
  ),
  IncorrectContactInfo: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="8" r="2" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="8" y1="4" x2="16" y2="20" />
    </svg>
  ),
  MissingPhoneNumber: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3" strokeDasharray="3 3" />
      <text x="17" y="9" fontSize="9" textAnchor="middle" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">?</text>
    </svg>
  ),
  MissingEmail: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeDasharray="3 3" />
      <polyline points="22,6 12,13 2,6" />
      <text x="12" y="17" fontSize="7" textAnchor="middle" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">?</text>
    </svg>
  ),
  DuplicateContact: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="12" height="14" rx="2" />
      <rect x="9" y="8" width="12" height="14" rx="2" fill="none" />
      <line x1="6" y1="8" x2="10" y2="8" />
      <line x1="6" y1="11" x2="12" y2="11" />
    </svg>
  ),
  CrmSyncError: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 12a6 6 0 1 1 12 0" />
      <path d="M18 12a6 6 0 0 1-12 0" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  ),
  ContactNotFound: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="8" r="3" />
      <path d="M3 18c0-2.5 2.5-4.5 5.5-4.5" />
      <circle cx="16" cy="15" r="4" />
      <line x1="19" y1="18" x2="22" y2="21" />
    </svg>
  ),
  DealStuck: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16v12H4z" />
      <path d="M12 10v4M12 17h.01" strokeWidth="2.5" />
      <rect x="9" y="8" width="6" height="8" rx="1" fill="none" />
    </svg>
  ),

  // Communication Problems
  UnansweredCall: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      <text x="18" y="7" fontSize="8" textAnchor="middle" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">?</text>
    </svg>
  ),
  MessageFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="12" y1="7" x2="12" y2="11" />
      <circle cx="12" cy="14" r="0.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  EmailFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  ),
  EmailNotDelivered: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
      <path d="M17 17l4-4M21 17h-4" />
    </svg>
  ),
  NoResponse: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <circle cx="8" cy="10" r="1" fill={props.color || "currentColor"} />
      <circle cx="12" cy="10" r="1" fill={props.color || "currentColor"} />
      <circle cx="16" cy="10" r="1" fill={props.color || "currentColor"} />
    </svg>
  ),
  DelayedResponse: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="10" r="4" />
      <polyline points="12 8 12 10 14 10" />
    </svg>
  ),
  FollowUpMissed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  ),
  NotificationFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  ),

  // General System States
  Pending: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" strokeDasharray="4 2" />
      <polyline points="12 7 12 12 15 12" />
    </svg>
  ),
  Processing: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a9 9 0 1 0 9 9" />
      <polygon points="21 3 21 9 15 9" fill={props.color || "currentColor"} />
    </svg>
  ),
  Success: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" fill="none" />
      <polyline points="8 12 11 15 16 9" strokeWidth="2.5" />
    </svg>
  ),
  Failed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="9" y1="9" x2="15" y2="15" strokeWidth="2.5" />
      <line x1="15" y1="9" x2="9" y2="15" strokeWidth="2.5" />
    </svg>
  ),
  Warning: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" strokeWidth="2" />
      <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
    </svg>
  ),
  Error: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
      <line x1="12" y1="8" x2="12" y2="13" strokeWidth="2.5" />
      <circle cx="12" cy="16" r="0.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  Blocked: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" strokeWidth="2.5" />
    </svg>
  ),
  Disabled: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="6" opacity="0.4" />
      <circle cx="8" cy="12" r="4" fill={props.color || "currentColor"} />
    </svg>
  ),
  Expired: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="6" x2="12" y2="12" />
      <line x1="12" y1="12" x2="16" y2="12" />
      <line x1="4" y1="4" x2="20" y2="20" />
    </svg>
  ),
  Cancelled: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="8" y1="12" x2="16" y2="12" strokeWidth="2.5" />
    </svg>
  ),
  Completed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <polyline points="7 12 10 15 17 8" strokeWidth="2.5" />
    </svg>
  ),
  InProgress: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a9 9 0 0 1 9 9" strokeDasharray="3 3" />
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 14" />
    </svg>
  ),
  Waiting: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" strokeDasharray="2 2" />
    </svg>
  ),
  Retry: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <polygon points="3 3 3 8 8 8" fill={props.color || "currentColor"} />
    </svg>
  ),
  AutoRetry: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <polygon points="3 3 3 8 8 8" fill={props.color || "currentColor"} />
      <path d="M3 12a9 9 0 0 0 15 6.7l3-2.7" />
      <polygon points="21 21 21 16 16 16" fill={props.color || "currentColor"} />
    </svg>
  ),
  ManualInterventionRequired: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11l-5-5L3 16v5h5l10-10z" />
      <circle cx="18" cy="6" r="4" fill="none" />
      <line x1="18" y1="4" x2="18" y2="6" />
      <circle cx="18" cy="8" r="0.5" fill={props.color || "currentColor"} />
    </svg>
  ),

  // Security / Validation
  InvalidInput: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
      <line x1="8" y1="10" x2="12" y2="14" />
      <line x1="12" y1="10" x2="8" y2="14" />
    </svg>
  ),
  ValidationFailed: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <polyline points="8 12 11 15 16 9" opacity="0.3" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  MissingRequiredField: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="12" rx="2" strokeDasharray="3 3" />
      <text x="7" y="15" fontSize="12" fill={props.color || "currentColor"} fontWeight="bold">﹡</text>
    </svg>
  ),
  IncorrectFormat: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="17" />
      <line x1="16" y1="13" x2="8" y2="17" />
    </svg>
  ),
  ExpiredToken: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-2-2l2 2" />
      <path d="M15 5h3v3" />
      <rect x="3" y="11" width="14" height="10" rx="2" strokeDasharray="3 3" />
      <circle cx="10" cy="16" r="2" />
    </svg>
  ),
  InvalidToken: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="14" height="10" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      <line x1="8" y1="14" x2="12" y2="18" />
      <line x1="12" y1="14" x2="8" y2="18" />
    </svg>
  ),
  Unauthorized: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" fill="none" />
      <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
    </svg>
  ),
  PermissionRequired: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <circle cx="12" cy="15" r="0.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  DuplicateRequest: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9h16M16 5l4 4-4 4" />
      <path d="M4 17h16M16 13l4 4-4 4" />
    </svg>
  ),
  SuspiciousActivity: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="9" x2="12" y2="12" fill={props.color || "currentColor"} />
    </svg>
  ),

  // Lead / Customer / Data / Automation Process Icons
  Capture: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" />
      <path d="M4 7c0 4 3 7 7 7s7-3 7-7" />
      <circle cx="11" cy="19" r="3" fill="none" strokeWidth="2" />
      <path d="M11 11v5" />
    </svg>
  ),
  Collect: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3h16l-5 6v5l-6 3V9L4 3z" />
      <rect x="6" y="18" width="12" height="4" rx="1" />
    </svg>
  ),
  Qualify: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="4" />
      <path d="M2 20c0-3.3 3.1-6 7-6" />
      <circle cx="18" cy="15" r="4" fill="none" />
      <polyline points="16 15 17.5 16.5 20 13.5" />
    </svg>
  ),
  Validate: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h5" />
      <circle cx="16" cy="16" r="4" fill="none" />
      <polyline points="14 16 15.5 17.5 18 14.5" />
    </svg>
  ),
  Verify: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="8 11 11 14 16 9" />
    </svg>
  ),
  Enrich: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="14" height="16" rx="2" />
      <line x1="7" y1="9" x2="13" y2="9" />
      <line x1="7" y1="13" x2="11" y2="13" />
      <path d="M19 11v6M16 14h6" />
    </svg>
  ),
  Segment: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12L12 3A9 9 0 0 1 21 12z" fill={props.color || "currentColor"} />
      <line x1="12" y1="12" x2="5.6" y2="18.4" />
    </svg>
  ),
  Assign: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="7" r="3" />
      <path d="M2 18c0-2.5 2.5-4.5 5.5-4.5" />
      <path d="M13 12h8M18 9l3 3-3 3" />
    </svg>
  ),
  Route: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="2" fill={props.color || "currentColor"} />
      <path d="M7 12h5" />
      <path d="M12 12l4-5h4" />
      <path d="M12 12l4 5h4" />
      <polyline points="18 5 21 7 18 9" />
      <polyline points="18 15 21 17 18 19" />
    </svg>
  ),
  Score: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M19.07 4.93A10 10 0 0 0 2.34 14.88" />
      <polygon points="12 4 13 6 15 6 13.5 7.5 14 9.5 12 8.2 10 9.5 10.5 7.5 9 6 11 6 12 4" fill={props.color || "currentColor"} />
    </svg>
  ),
  Nurture: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 10V20M12 10C8 10 6 7 6 4C9 4 12 7 12 10ZM12 14C16 14 18 11 18 8C15 8 12 11 12 14Z" />
      <path d="M4 20c2-2 5-2 8-2s6 0 8 2" />
    </svg>
  ),
  Engage: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 9A5 5 0 0 0 4 9c0 3 2.5 4.5 4 5.5V17l2.5-1.5H14" />
      <path d="M18 15c2 0 3-1.5 3-3.5S19.5 8 17.5 8" />
      <polygon points="9 5 7 9 9 9 8 12 11 8 9 8 9 5" fill={props.color || "currentColor"} />
    </svg>
  ),
  Convert: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16l-5 6v5l-6 3V10L4 4z" />
      <path d="M12 18v4" />
      <polyline points="9 20 12 23 15 20" />
    </svg>
  ),
  Close: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 11l4-4 4 4-4 4zM22 11l-4-4-4 4 4 4z" />
      <path d="M6 11l6 5 6-5" />
      <circle cx="12" cy="16" r="3" fill={props.color || "currentColor"} />
    </svg>
  ),
  Retain: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      <path d="M3 9a9 9 0 0 1 18 0" />
      <polyline points="18 5 21 9 17 11" />
    </svg>
  ),
  Reactivate: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="3" />
      <path d="M6 19c0-2.5 2.5-4.5 6-4.5" />
      <path d="M20 12a8 8 0 1 1-2.3-5.7L20 9" />
      <polyline points="20 4 20 9 15 9" />
    </svg>
  ),
  DataInput: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="4" width="12" height="16" rx="2" />
      <path d="M2 12h10M9 9l3 3-3 3" />
    </svg>
  ),
  DataExtract: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3" />
      <path d="M14 15l5-5M19 14V10h-4" />
    </svg>
  ),
  DataParse: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16M4 12h8M4 18h12" />
      <circle cx="18" cy="12" r="2" fill={props.color || "currentColor"} />
      <circle cx="20" cy="18" r="1.5" />
    </svg>
  ),
  DataClean: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="14" height="16" rx="2" />
      <path d="M7 9h6M7 13h4" />
      <path d="M17 12l4-4M19 10l2 2" />
      <path d="M18 3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill={props.color || "currentColor"} stroke="none" />
    </svg>
  ),
  DataTransform: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="6" height="8" rx="1" />
      <circle cx="18" cy="12" r="4" />
      <path d="M10 12h4M12 10l2 2-2 2" />
    </svg>
  ),
  Sync: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <polyline points="3 3 3 8 8 8" />
      <path d="M3 12a9 9 0 0 0 15 6.7l3-2.7" />
      <polyline points="21 21 21 16 16 16" />
    </svg>
  ),
  DataStore: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      <polyline points="12 9 12 15 15 12" />
    </svg>
  ),
  Organize: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
    </svg>
  ),
  Update: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" />
      <path d="M18 14l3-3-3-3-3 3z" />
      <path d="M15 17l6-6" />
    </svg>
  ),
  Retrieve: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <rect x="8" y="8" width="6" height="6" rx="1" fill={props.color || "currentColor"} />
    </svg>
  ),
  Analyze: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <path d="M7 13l2.5-3 2 2 3-4" />
    </svg>
  ),
  Export: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="12" height="16" rx="2" />
      <path d="M12 12h10M18 8l4 4-4 4" />
    </svg>
  ),
  Detect: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12L18 6" />
      <circle cx="16" cy="8" r="1.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  Listen: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    </svg>
  ),
  Receive: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 4 20 20 20 20 17" />
      <polyline points="7 11 12 16 17 11" />
      <line x1="12" y1="4" x2="12" y2="16" />
    </svg>
  ),
  Decide: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3" />
      <path d="M12 8v4M12 12L6 17M12 12l6 5" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </svg>
  ),
  Filter: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
      <line x1="8" y1="2" x2="16" y2="2" />
    </svg>
  ),
  Match: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11a2 2 0 0 1 2-2h2a2 2 0 0 0 2-2 2 2 0 0 1 2-2h2" />
      <path d="M20 13a2 2 0 0 1-2 2h-2a2 2 0 0 0-2 2 2 2 0 0 1-2 2h-2" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  Execute: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3" />
      <polygon points="12 6 9 12 12 12 11 16 14 11 12 11 12 6" fill={props.color || "currentColor"} stroke="none" />
    </svg>
  ),
  Notify: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <path d="M21 5a9 9 0 0 1 0 6M3 5a9 9 0 0 0 0 6" />
    </svg>
  ),
  Log: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 8h10M7 12h10M7 16h6" strokeDasharray="2 2" />
    </svg>
  ),
  Escalate: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 19 9 14 14 17 20 8" />
      <polyline points="15 8 20 8 20 13" />
      <line x1="20" y1="3" x2="20" y2="5" />
      <circle cx="20" cy="6.5" r="0.4" fill={props.color || "currentColor"} />
    </svg>
  ),
  Crm: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2.5" />
      <path d="M5 16c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5" />
      <line x1="15" y1="8" x2="19" y2="8" />
      <line x1="15" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Outreach: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l18-5v12L3 13v-2z" />
      <path d="M11.6 16.8l1.4 4.2" />
    </svg>
  ),
  Proposal: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M8 17c2 0 2-2 4-2s2 2 4 2" />
    </svg>
  ),
  Negotiate: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18M5 8l7-3 7 3M5 8l-3 6h6l-3-6zM19 8l-3 6h6l-3-6z" />
    </svg>
  ),
  Deal: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 11l4-4 4 4-4 4zM22 11l-4-4-4 4 4 4z" />
      <path d="M6 11l6 5 6-5" />
      <circle cx="12" cy="7" r="2" fill={props.color || "currentColor"} />
    </svg>
  ),
  Upsell: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M10 9.5h3.5a1.25 1.25 0 0 1 0 2.5H10a1.25 1.25 0 0 0 0 2.5h3.5" />
      <polyline points="17 4 21 4 21 8" />
      <line x1="15" y1="10" x2="21" y2="4" />
    </svg>
  ),
  Attract: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3v6a6 6 0 0 0 12 0V3h-4v6a2 2 0 0 1-4 0V3H6z" />
      <circle cx="6" cy="19" r="1.5" />
      <circle cx="12" cy="20" r="1.5" />
      <circle cx="18" cy="19" r="1.5" />
    </svg>
  ),
  Reach: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" fill={props.color || "currentColor"} />
      <circle cx="12" cy="12" r="7" strokeDasharray="3 3" />
      <circle cx="12" cy="12" r="10" opacity="0.5" />
    </svg>
  ),
  Retarget: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" fill={props.color || "currentColor"} />
      <path d="M21 12a9 9 0 0 1-9 9" />
      <polyline points="15 21 12 21 12 18" />
    </svg>
  ),
  Measure: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="14" width="18" height="6" rx="1" />
      <line x1="7" y1="14" x2="7" y2="17" />
      <line x1="11" y1="14" x2="11" y2="18" />
      <line x1="15" y1="14" x2="15" y2="17" />
      <path d="M4 10l5-5 4 3 6-6" />
    </svg>
  ),
  Optimize: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17l6-6 4 4 8-8" />
      <polyline points="17 7 21 7 21 11" />
      <circle cx="9" cy="11" r="2" fill={props.color || "currentColor"} />
    </svg>
  ),
  Prompt: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9l4 3-4 3M14 15h3" />
      <path d="M19 3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill={props.color || "currentColor"} stroke="none" />
    </svg>
  ),
  Understand: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a6 6 0 0 0-6 6c0 2.2 1.2 4.2 3 5.3V16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2.7c1.8-1.1 3-3.1 3-5.3a6 6 0 0 0-6-6z" />
      <line x1="10" y1="20" x2="14" y2="20" />
      <path d="M12 6.5v4" strokeWidth="2.5" />
    </svg>
  ),
  Classify: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="5" height="14" rx="1" />
      <rect x="9.5" y="5" width="5" height="14" rx="1" />
      <rect x="16" y="5" width="5" height="14" rx="1" />
      <text x="5.5" y="14" fontSize="6" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">A</text>
      <text x="12" y="14" fontSize="6" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">B</text>
      <text x="18.5" y="14" fontSize="6" fontWeight="bold" fill={props.color || "currentColor"} stroke="none">C</text>
    </svg>
  ),
  Generate: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4a1 1 0 0 0-1.4 0l-9.1 9.1a1 1 0 0 0 0 1.4l1.5 1.5a1 1 0 0 0 1.4 0l9.1-9.1a1 1 0 0 0 0-1.4z" />
      <path d="M18 3l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill={props.color || "currentColor"} stroke="none" />
      <path d="M6 3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill={props.color || "currentColor"} stroke="none" />
    </svg>
  ),
  Monitor: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <path d="M6 10h3l2-4 3 8 2-4h2" />
    </svg>
  ),
  Learn: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12.5V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-3.5" />
      <circle cx="12" cy="10" r="1.5" fill={props.color || "currentColor"} />
    </svg>
  ),
  Respond: (props) => (
    <svg viewBox="0 0 24 24" width={props.size} height={props.size} fill="none" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6A8.38 8.38 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8.5z" />
      <polygon points="13 7 9 12 12 12 11 16 15 11 12 11 13 7" fill={props.color || "currentColor"} />
    </svg>
  )
};

export const CONCEPTUAL_ICON_KEYS = Object.keys(CONCEPT_SVG_ICONS);

// Auto-extract ALL icon component names from developer-icons package
const rawDevKeys = Object.keys(DevIcons).filter(key => {
  if (key === 'default' || key === 'createIcon' || key === 'Icon') return false;
  return typeof DevIcons[key] === 'function';
});

// Clean keys list (e.g. "React", "Docker", "Python", "Rust", "NextJs", etc.)
export const ALL_DEV_ICON_KEYS = rawDevKeys.map(key => key.replace(/Icon$/, '')).filter((val, index, self) => self.indexOf(val) === index);

export const TECH_BRAND_KEYS = [
  ...ALL_DEV_ICON_KEYS,
  ...Object.keys(TECH_SVG_LOGOS)
].reduce((acc, currentKey) => {
  const exists = acc.some(k => k.toLowerCase() === currentKey.toLowerCase());
  if (!exists) {
    acc.push(currentKey);
  }
  return acc;
}, []);

export default function DynamicIcon({ name, size = 32, color, className = '' }) {
  if (!name) return <LucideIcons.Sparkles size={size} color={color} className={className} />;

  if (name.startsWith('lobe:')) {
    const slug = name.split(':')[1];
    return <img src={`https://unpkg.com/@lobehub/icons-static-svg@latest/icons/${slug}.svg`} alt={slug} width={size} height={size} className={className} />;
  }

  // 1. Case-insensitive lookup in new CONCEPT_SVG_ICONS
  const matchedConceptKey = CONCEPTUAL_ICON_KEYS.find(
    key => key.toLowerCase() === name.toLowerCase()
  );
  if (matchedConceptKey) {
    const ConceptSvg = CONCEPT_SVG_ICONS[matchedConceptKey];
    return <ConceptSvg size={size} color={color} className={className} />;
  }

  // 2. Exact match in developer-icons (ALWAYS renders ORIGINAL MULTI-COLOR BRAND SVG!)
  const DevIconComp = DevIcons[name] || DevIcons[`${name}Icon`];
  if (DevIconComp && typeof DevIconComp === 'function') {
    return <DevIconComp size={size} className={className} style={{ width: size, height: size, display: 'inline-block' }} />;
  }

  // 3. Case-insensitive lookup in developer-icons
  const matchedDevKey = rawDevKeys.find(
    key => key.toLowerCase() === name.toLowerCase() || key.toLowerCase() === `${name}icon`.toLowerCase()
  );
  if (matchedDevKey) {
    const Component = DevIcons[matchedDevKey];
    if (typeof Component === 'function') {
      return <Component size={size} className={className} style={{ width: size, height: size, display: 'inline-block' }} />;
    }
  }

  // 4. Direct SVG Tech Logo match with vibrant brand colors
  const TechSvg = TECH_SVG_LOGOS[name];
  if (TechSvg) {
    return <TechSvg size={size} color={color} className={className} />;
  }

  // 5. Fallback to Lucide Icons catalog (uses theme color)
  const LucideComp = LucideIcons[name] || LucideIcons.Sparkles;
  return <LucideComp size={size} color={color} className={className} />;
}
