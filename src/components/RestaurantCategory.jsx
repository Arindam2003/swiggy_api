import ItemCategory from "./ItemCategory";
const RestaurantCategory = ({ data, Toggle, setCurrentIndex }) => {

    const clickHandler = () => {
        setCurrentIndex();
    }

    return (
        <div className=" bg-pink-50 rounded-2xl mb-3 px-8 py-3">
            <div onClick={clickHandler} className="Head flex justify-between cursor-pointer mb-2 py-2 border-b-2 border-gray-300">
                <div className="flex font-bold gap-2">
                    <h3 className="font-bold text-xl">{data.title}</h3>
                    <h3 className="font-bold text-xl">{"(" + data.itemCards.length + ")"}</h3>
                </div>
                <span>🔽</span>
            </div>
            <div className="mb-3">
                {Toggle && <ItemCategory items={data.itemCards} />}
            </div>
        </div>
    )
}

export default RestaurantCategory