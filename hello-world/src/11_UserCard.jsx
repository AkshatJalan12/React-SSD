import { UserInfo } from "./10_UserInfo"

export const UserCard = (props) => {
    return (
        <div>
            <h2>User Details </h2>
            <UserInfo {...props} />
        </div>
    )
}