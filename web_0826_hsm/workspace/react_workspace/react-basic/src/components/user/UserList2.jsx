import CreateUser from "./CreateUser";
import UserList1 from "./UserList1";
import { useRef, useState } from "react";

const UserList2 = () => {


    // users 객체에 값을 등록하고 삭제하기 위한 컴포넌트
    const [users, setUsers] = useState([
        {
            id:1,
            username: 'tiffany',
            email: 'tiffany@example.com',
            active: true
        },
        {
            id:2,
            username: 'hirono',
            email: 'hirono@example.com',
            active: true
        },
        {
            id:3,
            username: 'jamie',
            email: 'jamie@example.com',
            active: false
        }
    ])


    // id 설정
    const nextId = useRef(4); // 객체가 3개 있으니 4부터 시작 아무것도 없으면 0


    const [inputs, setInputs] = useState({
        username: '',
        email: ''
    });

    const {username, email} = inputs;

    const onChange = (e) => {
        const {name, value} = e.target;
        setInputs({
            // 기존 input 복사
            ...inputs,
            [name] : value
        });
    }


    // onCreate() 설정 => 추가
    // 객체를 생성하여 users 배열에 추가
    const onCreate = () => {
        const user = {
            id: nextId.current,
            // username: username, // key 와 value 이름이 같으면 하나로 축약 가능
            username,
            email,
            active: false
        }

        // push , pop 은 사용하지 않음: 원본의 데이터가 변경되는 값은 쓰지 않음
        setUsers([...users].concat(user));

        nextId.current +=1; 
        setInputs({
            username: '',
            email: ''
        }); 


    }

    const onRemove = (id) => {
        // id : 파라미터의 값으로 가져온 값
        // 삭제 : users.id 값과 파라미터의 id 값이 일치하지 않는 것만 남기기
        setUsers(users.filter( user => user.id !== id ));
        // setUsers(users.filter(user => user.id !== id))
    }

    const onToggle = (id) => {
        // 현재 클릭한 id의 유저 active 값을 반대로 설정
        // ...user 안하면 active 값만 설정됨
        setUsers(users.map(user => user.id===id?{...user, active: !user.active} : user ));
    }

    const countActiveUser = () => {
        return users.filter( user => user.active).length;
    }

    const count = countActiveUser();

    return(
        <div>
            {/* 등록 컴포넌트 CreateUser*/}
            <CreateUser
                username={username}
                email={email}
                onChange={onChange}
                onCreate={onCreate}
            />
            {/* UserList 컴포넌트 */}
            <UserList1
                users = {users}
                onRemove={onRemove}
                onToggle = {onToggle}
            />
            <div>활성 사용자 수 : {count}</div>
        </div>
    )
}

export default UserList2;