import Link from "next/link";
export default function NotFound() {
  return <div className="p-10"><h1 className="display text-4xl">This universe does not exist</h1><Link className="btn mt-6 inline-block" href="/">Back to EARTH-616</Link></div>;
}
