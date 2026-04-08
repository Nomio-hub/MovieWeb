import { Component1 } from "@/components/Component1";
import { Header } from "@/components/Header";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div>
        <Header />
      </div>
      <div>
        <Component1 />
      </div>
    </div>
  );
}
