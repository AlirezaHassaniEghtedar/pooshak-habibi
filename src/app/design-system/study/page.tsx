import { Hero } from "@/components/Hero";
import { notFound } from "next/navigation";
import "../../home.css";
export default function Study() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Hero study />;
}
