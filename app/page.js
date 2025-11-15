import Link from "next/link";
import Layout from "../app/navigation";

export default function Home() {
  return (
    <Layout>
      <div className=" p-6 flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="flex flex-col">
          <h1 className="text-5xl">hello world</h1>
          <Link href={"/about"}> click me </Link>
          <Link href={"/posts/1"}> id 1  </Link>
          <Link href={"/posts/2"}> id 2 </Link>
        </div>
      </div>
    </Layout>
  );
}
