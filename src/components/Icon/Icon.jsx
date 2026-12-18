function Icon({ name, size = 18, className = '' }) {
  if (name === 'logo') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 52 52"
        fill="none"
        aria-hidden="true"
        className={['bento-icon', className].filter(Boolean).join(' ')}
      >
        <path
          d="M39 0H26V13H13H0V26V39V52H13H26V39H39H52V26V13V0H39ZM13 39H26V26H39V13H26V26H13V39Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="currentColor"
        />
      </svg>
    );
  }

  const sharedProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    'aria-hidden': 'true',
    className: ['bento-icon', className].filter(Boolean).join(' '),
  };

  if (name === 'user') {
    return (
      <svg {...sharedProps}>
        <rect x="8" y="3" width="8" height="8" />
        <path d="M4 21v-4h16v4" />
      </svg>
    );
  }

  if (name === 'widgets') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="3" width="8" height="8" />
        <rect x="13" y="3" width="8" height="5" />
        <rect x="13" y="10" width="8" height="11" />
        <rect x="3" y="13" width="8" height="8" />
      </svg>
    );
  }

  if (name === 'about') {
    return (
      <svg {...sharedProps}>
        <path d="M4 6h16M4 12h12M4 18h8" />
      </svg>
    );
  }

  if (name === 'social') {
    return (
      <svg {...sharedProps}>
        <path d="M9 15 15 9" />
        <path d="M11 6h7v7" />
        <path d="M13 18H6v-7" />
      </svg>
    );
  }

  if (name === 'project') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="3" width="18" height="18" />
        <path d="m8 16 8-8M10 8h6v6" />
      </svg>
    );
  }

  if (name === 'music') {
    return (
      <svg {...sharedProps}>
        <path d="M9 17V5l10-2v12" />
        <rect x="4" y="15" width="5" height="5" />
        <rect x="14" y="13" width="5" height="5" />
      </svg>
    );
  }

  if (name === 'image') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="4" width="18" height="16" />
        <rect x="7" y="8" width="3" height="3" />
        <path d="m21 16-5-5-9 9" />
      </svg>
    );
  }

  if (name === 'edit') {
    return (
      <svg {...sharedProps}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5 20.5 7.5 7.5 20.5H3.5v-4L16.5 3.5Z" />
      </svg>
    );
  }

  if (name === 'palette') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="3" width="18" height="18" />
        <path d="M3 10h18M10 10v11" />
      </svg>
    );
  }

  if (name === 'settings') {
    return (
      <svg {...sharedProps}>
        <rect x="9" y="9" width="6" height="6" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
      </svg>
    );
  }

  if (name === 'search') {
    return (
      <svg {...sharedProps}>
        <rect x="4" y="4" width="12" height="12" />
        <path d="m20 20-4-4" />
      </svg>
    );
  }

  if (name === 'check') {
    return (
      <svg {...sharedProps}>
        <path d="m5 12 4.5 4.5L19 7" />
      </svg>
    );
  }

  if (name === 'alert') {
    return (
      <svg {...sharedProps}>
        <path d="M12 7v6M12 16.5v.5" />
      </svg>
    );
  }

  if (name === 'close') {
    return (
      <svg {...sharedProps}>
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    );
  }

  if (name === 'chevron') {
    return (
      <svg {...sharedProps}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    );
  }

  if (name === 'eye') {
    return (
      <svg {...sharedProps}>
        <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z" />
        <rect x="10" y="10" width="4" height="4" />
      </svg>
    );
  }

  if (name === 'arrowUpRight') {
    return (
      <svg {...sharedProps}>
        <path d="M7 17 17 7M9 7h8v8" />
      </svg>
    );
  }

  return null;
}

export default Icon;
