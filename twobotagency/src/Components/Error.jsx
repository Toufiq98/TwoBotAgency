import React from 'react';
import Wrong from "../../src/assets/Lotties/Lottie1.json";
import Lottie from 'lottie-react';


const Error = () => {
    return (
        <div className="flex justify-center items-center min-h-screen bg-white p-4">
            <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
               <Lottie animationData={Wrong} loop={true}></Lottie>
            </div>
        </div>
    );
};

export default Error;