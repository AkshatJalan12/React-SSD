import "./15_Alert.css"

export const Alert = ({children, type="success"}) => {
    return (
    <div className={`alert ${type}`}>{children}</div>
    ); 
}