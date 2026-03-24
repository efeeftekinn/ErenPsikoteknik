import { HomeHero } from "@/components/sections/HomeHero";
import { HomeStatsBar } from "@/components/sections/HomeStatsBar";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeProcess } from "@/components/sections/HomeProcess";
import { HomeCtaBanner } from "@/components/sections/HomeCtaBanner";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeStatsBar />
      <HomeServices />
      <HomeProcess />
      <HomeCtaBanner />
    </>
  );
}
