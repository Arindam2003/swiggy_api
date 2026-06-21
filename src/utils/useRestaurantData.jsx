import { useEffect, useState } from "react";
import { MENU_URL } from "../utils/constatData";

const useRestaurantData = (resId) => {
    const [ResData, setResData] = useState(null);

    useEffect(() => {
        fetchApi();
    }, [])


    const fetchApi = async () => {
        // const response = await fetch(MENU_URL + resId +"&catalog_qa=undefined&submitAction=ENTER");
        const response = await fetch("https://corsproxy.io/?" +
            encodeURIComponent(MENU_URL + resId + "&catalog_qa=undefined&submitAction=ENTER"));

        console.log(response);
        
        

        setResData(response.data);
    }

    return ResData;
}

export default useRestaurantData;