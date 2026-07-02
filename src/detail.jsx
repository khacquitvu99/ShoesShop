export default function Detail(props) {
    const { shoe, isOpen, onClose } = props;
    if (!isOpen || !shoe) return null;
    return (
        <>
            <div
                id="default-modal"
                tabIndex="-1"
                aria-hidden="true"
                className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-900/40">
                <div className="relative p-4 w-full max-w-2xl max-h-full">
                    {/* Modal content */}
                    <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
                        {/* Modal header */}
                        <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
                            <h3 className="text-lg font-medium text-heading">
                                Thông tin chi tiết sản phẩm
                            </h3>
                        </div>
                        {/* Modal body */}
                        <div className="space-y-4 md:space-y-6 py-4 md:py-6">
                            <span className="flex justify-center w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
                                <img className="w-64 h-64 object-cover" src={`./../image/${shoe.image}`} alt={shoe.name} />
                            </span>
                            <h3 className="text-lg font-bold text-gray-900">Tên SP: {shoe.name}</h3>
                            <p className="text-xl font-bold text-indigo-600">${shoe.price.toFixed(2)}</p>
                            <p className="text-base leading-relaxed text-gray-500">Alias: {shoe.alias}</p>
                            <p className="text-base leading-relaxed text-gray-500">Mô tả: {shoe.shortDescription}</p>
                            <p className="text-base leading-relaxed text-gray-500">Số lượng: {shoe.quantity}</p>
                        </div>
                        <div onClick={onClose}
                            className="flex items-center justify-center space-x-2 rounded-b border-t border-default pt-4 md:pt-5">
                            <button data-modal-hide="default-modal" type="button"
                                className="text-gray-500 bg-white hover:bg-gray-100 rounded-base border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10">
                                Close</button>
                        </div>
                        {/* Modal footer */}
                        <div
                            className="flex items-center border-t border-default space-x-4 pt-4 md:pt-5">
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}