const User = ({user}) => {
    return(
        <div>
            <h3> {user.id} : {user.username} ({user.email})</h3>
        </div>
    )
}


const UserList = () => {

    const users = [
        {
            id:1,
            username: 'tiffany',
            email: 'tiffany@example.com'
        },
        {
            id:2,
            username: 'hirono',
            email: 'hirono@example.com'
        },
        {
            id:3,
            username: 'jamie',
            email: 'jamie@example.com'
        }
    ]



    return(
        <div>
            <h2>UserList 컴포넌트 영역</h2>
            {/* <h3>{users[0].id} : {users[0].username} ( {users[0].email} )</h3>
            <h3>{users[1].id} : {users[1].username} ( {users[1].email} )</h3>
            <h3>{users[2].id} : {users[2].username} ( {users[2].email} )</h3> */}

            {/* 반복문 */}
            {/* for 문이 아닌 map 을 사용한다 */}
            {
                users.map( user =>(
                    <User key={user.id} user={user} />
                    // <h3> {user.id} : {user.username} ( {user.email} )</h3>
                    // 컴포넌트로 분리해서 사용하기
                ) )
            }
            {
                // 만약 키로 사용할 값이 없다면 array index 를 사용
                users.map( (user, index) => (
                    <User key={index} user={user} />
                ) )
            }
            
        </div>

    )

}
export default UserList;