import { useEffect, useState } from "react";

const useGithubData=()=>{
    const [githubData, setGithubData] = useState(null);

    useEffect(() => {
        fetchApi();
    }, [])

    const fetchApi = async () => {
        const data = await fetch("https://api.github.com/users/arindam2003");
        const json = await data.json();
        setGithubData(json);
    }

    return githubData;
}

export default useGithubData;