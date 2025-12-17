import { DiceGame } from "@/components/DiceGame";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dice Game",
  description: "Simple Dice Game application",
};

export default function Home() {
  return <DiceGame />;
}
