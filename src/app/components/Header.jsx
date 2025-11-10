import { GoBell } from "react-icons/go";

const Header = () => {
    return (
        <header className="flex justify-between items-center px-4 py-3 mb-3">
            <h1 className="font-bold text-lg">FamilyFriends</h1>
            <GoBell className="text-2xl" />
        </header>
    );
};

export default Header;