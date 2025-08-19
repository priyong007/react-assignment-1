import { Helmet } from "react-helmet";
import Contacts from "../Components/HomeCompo/Contacts";



const Contact = () => {
    return (
        <div>
            <Helmet/>
            <title> Contact Page</title>
            <Helmet/> 
           <Contacts /> 
        </div>
    );
};

export default Contact;