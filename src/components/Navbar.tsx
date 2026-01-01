import Link from "next/link";

export default function Page() {
  return (
    <div style={{ padding: "40px" }}>
      
      <div style={{ marginBottom: "px" }}>
        <Link href="/"> 
          <span style={{ color: "green", fontSize: "24px" }}>Home</span>
        </Link>
      </div>

      <div style={{ marginBottom: "px" }}>
        <Link href="/about">
          <span style={{ color: "red", fontSize: "24px" }}>About</span>
        </Link>
      </div>

      <div style={{ marginBottom: "px" }}>
        <Link href="/contact">
          <span style={{ color: "blue", fontSize: "24px" }}>Contact</span>
        </Link>
      </div>

    </div>
  );
}