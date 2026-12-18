// Jsx should be enclosed under single clossing tag because return statement can only return  one element
// We can either use div(or other single element) or React.Fragment or just <></>

import React from "react";

export const UserProfile = () => {
    return (
        <>
            <h1>Codevolution React Course</h1>
            <p>Author: Vishwas</p>
        </>
    );
};