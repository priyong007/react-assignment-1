import { Helmet } from "react-helmet";
import Team from "../Components/HomeCompo/Team";


const About = () => {
    return (
        <div>
            <Helmet/>
            <title> About Page</title>
            <Helmet/> 
           <Team />
        </div>
    );
};

export default About;