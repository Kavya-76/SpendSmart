// import { Poppins } from "next/font/google";
import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";

// const font = Poppins({
//   subsets: ["latin"],
//   weight: ["600"],
// });

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}
