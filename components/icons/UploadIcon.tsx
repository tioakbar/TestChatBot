
import React from 'react';

export default function UploadIcon(props: React.SVGProps<SVGSVGElement>): React.ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 16.5V9.75m0 0l-3.75 3.75M12 9.75l3.75 3.75M3.75 18A5.25 5.25 0 009 20.25h6a5.25 5.25 0 005.25-5.25c0-2.01-1.125-3.75-2.75-4.545A3.752 3.752 0 0018 6.75c0-1.06-.424-2.016-1.122-2.722A3.75 3.75 0 0014.25 3h-4.5A3.75 3.75 0 006 6.75c0 .351.043.693.128 1.022A5.23 5.23 0 003.75 12a5.25 5.25 0 000 6z"
      />
    </svg>
  );
}
