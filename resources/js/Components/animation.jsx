// AnimationList.js
import React from "react";
import Lottie from "react-lottie";

import emptyAnimation from "../assets/lotties/empty.json"; // Updated path
import loginAnimation from "../assets/lotties/login.json";

const defaultOptions = {
    loop: true,
    autoplay: true,
    rendererSettings: {
        preserveAspectRatio: "xMidYMid slice",
    },
};

export const AnimationList = [
    {
        id: 1,
        name: "Login",
        options: {
            ...defaultOptions,
            animationData: loginAnimation,
        },
    },
    {
        id: 2,
        name: "Empty",
        options: {
            ...defaultOptions,
            animationData: emptyAnimation,
        },
    },
    // Add more animations here
];

const AnimationRenderer = ({ id }) => {
    const animation = AnimationList.find((anim) => anim.id === id);
    return animation ? (
        <Lottie options={animation.options} height={300} width={300} />
    ) : null;
};

export default AnimationRenderer;
