import styles from "./15_Alert.module.css";

export const Alert = ({children, type="success"}) => {
    return (
    <div className={`${styles.alert} ${styles[type]}`}>{children}</div>
    ); 
}