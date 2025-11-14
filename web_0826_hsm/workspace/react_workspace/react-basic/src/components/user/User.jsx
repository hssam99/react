const User = ({user, onRemove, onToggle}) => {

    return(
        <div>
            <b style = {{color: user.active ? 'black' : 'gray'}}>{user.username}</b> <span>{user.email}</span>
            <button onClick = {()=>{onRemove(user.id)}}>x</button>
            <button onClick = {()=>{onToggle(user.id)}}>toggle</button>
        </div>
    )
}

export default User;