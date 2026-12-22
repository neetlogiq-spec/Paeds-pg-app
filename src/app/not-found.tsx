import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <h1>Not found</h1>
      <p>This page isn&apos;t available.</p>
      <Link href="/">Go home</Link>
    </div>
  );
}
