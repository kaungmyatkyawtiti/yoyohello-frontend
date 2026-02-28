import Link from "next/link";

export default function YoyoLogo() {
  return (
    <Link
      href="/"
      className="block w-fit p-2 rounded-full cursor-pointer hover:bg-accent"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-10 w-10 fill-yellow-600"
      >
        <path d="M4.5 2h4.5l3 5.5L15 2h4.5l-6 9.5V22h-3V11.5L4.5 2z" />

        <path
          d="M12 18.5c3.6 0 6.5-2.9 6.5-6.5s-2.9-6.5-6.5-6.5c-1.1 0-2.2 0.3-3.1 0.8L7.2 3.4C8.6 2.5 10.2 2 12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10c0-1.6 0.4-3.1 1.1-4.4l3.9 2.2c-0.3 0.7-0.5 1.4-0.5 2.2 0 3.6 2.9 6.5 6.5 6.5z"
          className="opacity-35"
        />
      </svg>
    </Link>
  )
}
