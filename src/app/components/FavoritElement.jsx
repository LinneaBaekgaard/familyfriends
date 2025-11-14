"use client";
import useStore from "../../store/favorits";
import { MdFavoriteBorder } from "react-icons/md";
import { CiStar } from "react-icons/ci";

const Favorite = ({ id }) => {
    const { favorite, toggleFavorite } = useStore();
    console.log(favorite);
    if (favorite.includes(id)) {
        console.log("Favorite:", id);
        return <CiStar onClick={() => toggleFavorite(id)} />;
    } else {
        console.log("Not Favorite:", id);
        return <MdFavoriteBorder onClick={() => toggleFavorite(id)} />;
    }
};

export default Favorite;
