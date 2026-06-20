import Hero from "./Hero";
import About from "./About";
import DepartmentsPreview from "./DepartmentsPreview";
import Posts from "./Posts";
import GuestLayouts from "../../components/layout/GuestLayout";
import RuangAdvok from "./RuangAdvok";

export default function Page() {
  return (
    <GuestLayouts>
      <Hero />
      <About />
      <DepartmentsPreview />
      <Posts />
      <RuangAdvok />
    </GuestLayouts>
  );
}


