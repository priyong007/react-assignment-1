import { Helmet } from "react-helmet";
import Gallerys from "../Components/HomeCompo/Gallerys";


const Gallery = () => {
    return (
        <div>
            <Helmet/>
            <title> Gallery Page</title>
            <Helmet/> 
            <Gallerys />
        </div>
    );
};

export default Gallery;