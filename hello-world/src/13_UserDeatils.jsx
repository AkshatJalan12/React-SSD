export const UserDetails = ({name, isOnline, hideOffline, isPremium, isNewUser, role}) => {
    if(hideOffline && !isOnline) {
        return null;
    }

    let roleBadge = null;
    if(role === "admin") {
        roleBadge = <span>🔑Admin</span>
    } else if(role === "moderator") {
        roleBadge = <span>👮Moderator</span>
    } else if(role === "VIP"){
        roleBadge = <span>💎VIP</span>
    }

   if(isOnline) {
    return(
        <div>
            <h3>{name} 
                {isPremium && <span>⭐</span>}
                {isNewUser && <span>🎉</span>}
                {roleBadge}
            </h3>
            <span>🟢 Online</span>
            <p>Available for Chat</p>
            <button>Send Message</button>
        </div>
    )
   }

   return(
     <div>
        <h3>{name}
            {isPremium && <span>⭐</span>}
            {isNewUser && <span>🎉</span>}
            {roleBadge}
        </h3>
        <span>Offline</span>
        <p>Not Available</p>
        <small>Check back later</small>
     </div>
   )
}