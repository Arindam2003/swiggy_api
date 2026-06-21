import ShimmerUI from "../components/Shimmerui";
import useGithubData from "../utils/useGithubData";

const About = () => {

    const githubData = useGithubData();

    if (githubData === null) return <ShimmerUI />

    return (
        <div className="w-1/2 m-auto text-center border-b-2 shadow-2xl py-5 bg-green-50 border-black mt-10 rounded-xl">
            <h3> {githubData.name}</h3>
            <h4>GitHub Followers - {githubData.followers}</h4>
            <h4>Public Repo - {githubData.public_repos}</h4>
        </div>
    )
}

export default About;