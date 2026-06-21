import { CDN_URL } from "../utils/constatData";

const CardsComponent = (props) => {
    const {
        name,
        cuisines,
        avgRating,
        cloudinaryImageId,
        sla,
    } = props.resData.info;

    return (
        <div className="w-65 border-b-4 overflow-hidden rounded-2xl h-82 hover:bg-pink-50  transition-all">
            <img
                className="h-40 rounded-t-lg w-full object-cover"
                src={CDN_URL + cloudinaryImageId} 
                alt={name}
            />
            <div className="p-2 ">
                <h5 className="mb-1 text-md font-bold tracking-tight text-gray-900">
                    {name}
                </h5>
                <p className="mb-1 font-sm text-gray-700">
                    ⭐ {avgRating} • <span>{sla.slaString}</span>
                </p>
                <p className="mb-2 font-normal text-gray-700 break-words">
                    {cuisines.join(", ")}
                </p>
                <button className="bg-red-300 px-2 py-1 rounded-2xl text-white font-bold border-b-4 cursor-pointer hover:bg-red-500  bottom-1.5">Order Now</button>
            </div>
        </div>
    );
};

// Heigher Order Components
// input - withDiscount output - withDiscountCards

export const WithDiscount = ()=>{
    return (props)=>{
        return (
            <div className="relative">
                <label className="absolute top-32 left-1 bg-black text-white px-3 py-1 rounded-xl shadow-md text-sm font-bold flex gap-2">
                    <span>{props.discount.header}</span>
                    <span >{props.discount.subHeader}</span>
                </label>
                <CardsComponent {...props}/>
            </div>
        )
    }
}

export default CardsComponent;
