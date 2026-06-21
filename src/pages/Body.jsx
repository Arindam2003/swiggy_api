import CardsComponent, { WithDiscount } from "../components/CardComponent";
import { useEffect, useState } from "react";
import ShimmerUI from '../components/Shimmerui';
import { Link } from "react-router-dom";
import { RESTURENT_LISTING } from "../utils/constatData";



const Body = () => {
    const [Resturant, setResturant] = useState([]);
    const [Search, setSearch] = useState([]);
    const [SearchText, setSearchText] = useState("");
    const WithDiscountCards = WithDiscount(CardsComponent);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        let data = await fetch(`${RESTURENT_LISTING}`);

        const json = await data.json();
        console.log(json); //chech this thig with log and change card accordingly


        const restaurantsData = json?.data?.cards[0]?.card?.card.gridElements?.infoWithStyle?.restaurants;
        // console.log(restaurantsData);

        setResturant(restaurantsData || []);
        setSearch(restaurantsData || []);
    }




    if (Resturant.length === 0) {
        return <div>
            <ShimmerUI />
        </div>
    }

    return (
        <div>
            <div className="filter-search flex my-8 gap-5 md:mx-15">
                <div className="search flex gap-3">
                    <input type="text" value={SearchText} onChange={(e) => {
                        setSearchText(e.target.value);
                    }} className="outline-0 border-2 rounded-xl px-5" />
                    <button onClick={() => {
                        const searchResult = Resturant.filter((restu) => {
                            return restu.info.name.toLowerCase().includes(SearchText.toLowerCase());
                        })
                        setSearch(searchResult);
                    }} className="px-5 py-1 border-b-4 cursor-pointer font-bold bg-green-600 text-white border-0 rounded-3xl">Search</button>
                </div>
                <button
                    onClick={() => {
                        const afterFilter = Resturant.filter((restu) => restu.info.avgRating > 4.2)
                        setSearch(afterFilter);
                    }}
                    className="px-5 py-1 bg-red-600 font-bold cursor-pointer border-b-4 text-white border-0 rounded-3xl">Filter</button>
            </div>
            <div className=' h-full w-full flex md:mx-15 mt-5 flex-wrap gap-10'>
                {
                    Search.map((restaurant) => (
                        <Link key={restaurant.info.id} to={"/restaurants/" + restaurant.info.id}>
                            {
                                restaurant.info.aggregatedDiscountInfoV3 ?
                                    <WithDiscountCards
                                        resData={restaurant}
                                        discount={restaurant.info.aggregatedDiscountInfoV3} /> :
                                    <CardsComponent
                                        resData={restaurant} />
                            }

                        </Link>
                    ))
                }
            </div>
        </div>
    )
}
export default Body;