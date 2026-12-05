import Link from "next/link";

export default function PageHead({ title }) {
  return (
    <div className="wrap page-head">
      <h1>{title}</h1>
      <div className="crumbs"><Link href="/">Home</Link> / {title}</div>
    </div>
  );
}
