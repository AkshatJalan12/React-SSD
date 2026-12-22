export const CustomButton = () => {

    const handleClick = (e) => {
        console.log("Clicked element: ", e.target);
        console.log("Clicked coordinates: ", e.clientX, e.clientY);
        console.log("Which mouse button: ", e.button);
        alert("Thanks for liking!");
    };

    return <button onClick={handleClick} >Like</button>
}

export const CustomButton2 = ({text}) => {
    const name = "Akshat";

    const handleClick = () => {
        console.log(`Hey ${name}, you clicked ${text}`  )
    }

    return <button onClick={handleClick}>{text}</button>
}