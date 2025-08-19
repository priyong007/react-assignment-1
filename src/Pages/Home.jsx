import { Helmet } from "react-helmet";
import Content from "../Components/HomeCompo/Content";
import Hero from "../Components/HomeCompo/Hero";
import Statics from "../Components/HomeCompo/Statics";


const Home = () => {
    return (
        <div>
            <Helmet/>
            <title> Habitat for Humanity </title>
            <Helmet/> 
            <Hero />
            <Content />
            <Statics />
        </div>
    );
};

export default Home;