import React from "react";

const CodeRenderer = ({ data }) => {
    return (
        <pre className="">
            <code className="text-sm text-gray-100">{data.code}</code>
        </pre>
    );
};

export default CodeRenderer;
