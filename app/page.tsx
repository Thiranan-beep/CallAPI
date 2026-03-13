import Link from "next/link";
import UsersClient from "@/app/components/UsersClient";
import UsersClientComplete from "./components/UserClientComplete";

export default function HomePage() {
  return (
    <main>
      <h1>หน้าแรก</h1>

      {/* เมนู */}
      <nav style={{ marginBottom: "20px" }}>
        <Link href="/">Home</Link>
        {" | "}
        <Link href="/post">Post</Link>
      </nav>

      <UsersClientComplete />
    </main>
  );
}