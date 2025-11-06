
import Link from "next/link";

const detail = () => {
    return (
        <section>
            <h1>Detaljeside</h1>
            <Link href="/">
                <button className="shadow-md">Tilbage til forside</button>
            </Link>
        </section>
    );

}

export default detail;