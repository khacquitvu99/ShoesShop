import DeTail from "./detail";

export default function Shoes(props) {
    const { shoe, onSelect, isSelected } = props;

    return (
        <div>
            <DeTail shoe={shoe} onSelect={onSelect} isOpen={isSelected} onClose={() => onSelect(null)} />
            <div>
                <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white hover:scale-105 transition-transform duration-300"
                >
                    <img
                        onClick={() => onSelect(shoe)}
                        className="w-full h-64 object-cover" src={`./../image/${shoe.image}`} alt={shoe.name} />
                    <div className="px-6 py-4">
                        <h3 className="text-lg font-bold text-gray-900">{shoe.name}</h3>
                        <p className="text-xl font-bold text-indigo-600">${shoe.price.toFixed(2)}</p>
                        <button className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-300">
                            Thêm vào giỏ hàng
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}