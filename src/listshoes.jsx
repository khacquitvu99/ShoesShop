import Shoes from "./shoes";
export default function ShoesProduct(props) {

    const renderListShoes = () => {

        const { listshoes, onSelectShoes, selectedShoes } = props;
        
        return listshoes.map((shoe) => <Shoes key={shoe.id} shoe={shoe} onSelect={onSelectShoes} isSelected={selectedShoes?.id === shoe.id} />);

    }
    return (
        <div className="min-h-screen bg-linear-to-tr from-slate-100 via-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">

            {/* Tiêu đề */}
            <div className="max-w-7xl mx-auto mb-10 text-center">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl drop-shadow-sm">
                    Bộ Sưu Tập Giày Mới Nhất
                </h1>
                <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-600 sm:mt-4 font-medium">
                    Khám phá những mẫu giày xu hướng mới nhất và nâng tầm phong cách của bạn với bộ sưu tập đa dạng của chúng tôi.
                </p>
            </div>

            {/* Lưới sản phẩm */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                {renderListShoes()}
            </div>
        </div>
    );
}