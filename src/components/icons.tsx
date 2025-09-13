import type { SVGProps } from "react";

export function CampusBuddyIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="url(#rainbow-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <defs>
                <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
                    <stop offset="50%" style={{ stopColor: 'rgb(236, 72, 153)' }} />
                    <stop offset="100%" style={{ stopColor: 'rgb(249, 115, 22)' }} />
                </linearGradient>
            </defs>
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
    );
}