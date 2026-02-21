
import React from 'react';
import { GalleryCategory, GalleryItem } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com', // Replace with actual SP Arts link
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com', // Replace with actual SP Arts link
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/1234567890', // Replace with actual WhatsApp number
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
      </svg>
    ),
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, category: GalleryCategory.RELIGIOUS, imageUrl: "/ganesha.jpeg", title: 'Ganesha Carving' },
  { id: 2, category: GalleryCategory.RELIGIOUS, imageUrl: "/Swami.jpeg", title: 'Swami Samarth Carving' },
  { id: 3, category: GalleryCategory.RELIGIOUS, imageUrl: "/maharaj.jpeg", title: 'Chatrapati Shivaji Maharaj Carving' },
  { id: 4, category: GalleryCategory.CUSTOM, imageUrl: "/tata.jpeg", title: 'Ratan Tata Customized Art' },
  { id: 5, category: GalleryCategory.PORTRAITS, imageUrl: 'https://picsum.photos/seed/portrait2/600/800', title: 'Family Art' },
  { id: 6, category: GalleryCategory.FRAMES, imageUrl: "/Frame-1.jpeg", title: 'Display of Frame on Wall' },
  { id: 7, category: GalleryCategory.PORTRAITS, imageUrl: 'https://picsum.photos/seed/religion2/600/800', title: 'Sacred Symbol' },
  { id: 8, category: GalleryCategory.CUSTOM, imageUrl: 'https://picsum.photos/seed/custom2/800/600', title: 'Pet Memorial' },
];

export const LeafSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 300 380"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
  >
    {/* Gradient */}
    <defs>
      <linearGradient id="leafGradient" x1="150" y1="0" x2="150" y2="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f6f2a" />
        <stop offset="70%" stopColor="#4caf1b" />
        <stop offset="100%" stopColor="#c6d94e" />
      </linearGradient>
      <style>
        {`
          .vein {
            stroke: #e4d965;
            stroke-width: 6;
            stroke-linecap: round;
            fill: none;
          }
        `}
      </style>
    </defs>

    {/* Leaf Shape */}
    <path
      d="
        M150 5
        C190 25 230 80 240 140
        C250 200 225 255 180 300
        C160 320 140 330 150 360
        C140 330 120 320 100 300
        C55 255 30 200 40 140
        C50 80 90 25 150 5
        Z"
      fill="url(#leafGradient)"
    />

    {/* Main Vein */}
    <path d="M150 40 L150 285" className="vein" />

    {/* Left Veins */}
    <path d="M150 110 C110 120 90 150 75 185" className="vein" />
    <path d="M150 150 C115 165 95 190 85 215" className="vein" />
    <path d="M150 190 C120 205 105 230 97 250" className="vein" />

    {/* Right Veins */}
    <path d="M150 110 C190 120 210 150 225 185" className="vein" />
    <path d="M150 150 C185 165 205 190 215 215" className="vein" />
    <path d="M150 190 C180 205 195 230 203 250" className="vein" />

    {/* Stem */}
    <path
      d="M150 285 C155 330 155 345 150 375 C145 345 145 330 150 285 Z"
      fill="#0f6f2a"
    />
  </svg>
);
