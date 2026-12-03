import Hero from "./Hero";
import About from "./About";
import ServicesHighlight from "./ServicesHighlight";
import Posts from "./Posts";
import GuestLayouts from "../../components/layout/GuestLayout";
import RuangAdvok from "./RuangAdvok";

export default function Page() {
  return (
    <GuestLayouts>
      <Hero />
      <About />
      <ServicesHighlight />
      <Posts />
      <RuangAdvok />
    </GuestLayouts>
  );
}