// Site-wide facts. Change them here once; every page picks them up.

const site = {
  name: 'Built by Utsav',
  owner: 'Utsav Jhakhariya',
  roleLine: 'AI Developer · Product & UX · Web Dev · Technical PM',
  location: 'London, ON',
  locationShort: 'London, ON',
  timeZone: 'America/Toronto',
  email: 'builtbyutsav@gmail.com',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/utsav-jhakhariya-0995a5274' },
    { label: 'Instagram', href: 'https://www.instagram.com/built.by.utsav' },
  ],
  availability: 'Available for freelance projects.',
  year: new Date().getFullYear(),
};

// Main navigation. `page` must match <body data-page="..."> on each HTML page.
const nav = [
  { page: 'work', label: 'Work', href: './' },
  { page: 'approach', label: 'Approach', href: 'approach.html' },
  { page: 'contact', label: 'Contact', href: 'contact.html' },
];
