// Every element must ends with a closing tag. Eg - <input .... /> ,  <br />

export const ContactForm = () => {
    return(
        <form >
            <input type="text" placeholder="Enter your name : "/>
            <br />
            <input type="email" placeholder="Enter email : " />
        </form>
    )
}


// Attribute name must be in camel case

// Since JSX is an extention of of JavaScript, HTML atrributes can conflict with JavaScript keywords need different names

export const StyledForm = () => {
    return(
        <form className="contact-form">
            <label htmlFor="username">Username :</label>
            <input type="text" id="username" className="form-input" />
            <br />
            <label htmlFor="email">Email : </label>
            <input type="email" id="email" className="formInput" tabIndex="1"/>
        </form>
    )
}
