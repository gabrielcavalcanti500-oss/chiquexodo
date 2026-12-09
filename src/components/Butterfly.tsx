export default function Butterfly({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
            <path
                fill="currentColor"
                d="M50 50C40 20 15 10 10 25c-4 14 10 30 30 30-14 4-22 16-14 26 9 9 22-2 24-22zM50 50c10-30 35-40 40-25 4 14-10 30-30 30 14 4 22 16 14 26-9 9-22-2-24-22z"
            />
        </svg>
    );
}