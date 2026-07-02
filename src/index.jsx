import { useState } from "react";
import Data from "./../data.json";
import ListShoes from "./listshoes";

export default function ShoesProduct() {
    const [listshoes, setListShoes] = useState(Data);
    const [selectedshoes, setSelectedshoes] = useState(null);

    const handleSelectShoes = (shoe) => {
        setSelectedshoes(shoe);
    }
    return (
        <div>
            <ListShoes
                listshoes={listshoes}
                onSelectShoes={handleSelectShoes}
                selectedShoes={selectedshoes}
            />
        </div>
    )
}