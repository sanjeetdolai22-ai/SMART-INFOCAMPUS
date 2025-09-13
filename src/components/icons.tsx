import type { SVGProps } from "react";

export function CampusBuddyIcon(props: SVGProps<SVGSVGElement>) {
    return (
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
            {...props}
        >
            <defs>
                <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
                    <stop offset="50%" style={{ stopColor: 'rgb(236, 72, 153)' }} />
                    <stop offset="100%" style={{ stopColor: 'rgb(249, 115, 22)' }} />
                </linearGradient>
            </defs>
            <g stroke="url(#rainbow-gradient)">
                <path d="M16.5 10.5c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6Z" />
                <path d="m14 17-1-1-3 3-1-1" />
                <path d="M8.5 2.5c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6Z" />
                <path d="m7 9 2 2 4-4" />
            </g>
        </svg>
    );
}
