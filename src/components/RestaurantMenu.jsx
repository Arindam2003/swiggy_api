import ShimmerUI from "./Shimmerui";
import { useParams } from "react-router-dom";
import useRestaurantData from "../utils/useRestaurantData";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {
    const { resId } = useParams();
    const ResData = useRestaurantData(resId); //! inner data && outer data

    const [currentIndex, setCurrentIndex] = useState(null);


    if (ResData == null) return <ShimmerUI />;

    const topData = ResData?.cards[2]?.card.card.info;
    // console.log(topData);




    const itemCategory = ResData?.cards[4]?.groupedCard?.cardGroupMap?.
        REGULAR?.cards?.filter((c) => c?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");

    // console.log(itemCategory);



    return (
        <div className=" w-200 m-auto mt-10 p-2">
            <h1 className="text-2xl font-extrabold">{topData?.name}</h1>
            <div className="w-full h-30 border-b-8 rounded-4xl my-5">
                <div className="border-2 rounded-3xl w-195 m-auto h-28 flex flex-col p-3 gap-1">
                    <p className="mb-1 font-bold text-gray-700">
                        ⭐ {topData.avgRating} {"(" + topData.totalRatingsString + ")"} • {topData.costForTwoMessage}
                    </p>
                    <p>• Outlet {topData.areaName}</p>
                    <p>• {topData.sla.slaString}</p>
                </div>
            </div>
            <div className="">
                {itemCategory.map((category, index) => (
                    <RestaurantCategory
                        key={category.card.card.categoryId} data={category?.card?.card}
                        Toggle={index === currentIndex && true}
                        setCurrentIndex={() => (setCurrentIndex(index))}
                    />
                ))}
            </div>

        </div>
    )
}

export default RestaurantMenu;