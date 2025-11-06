import Header from "./components/Header";
import Link from "next/link";
import PetList from "./components/PetList";

export default function Home() {
  return (
    <section>
      <Header />
      <Link href="/detail">
        <section>
          <PetList />
        </section>
      </Link>
    </section>
  );
}
