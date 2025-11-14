import { useRef, useState } from 'react';

const InputSample2 = () => {

    // input의 값이 여러개일 경우
    const [inputs, setInputs] = useState({
        // 여기서 사용할 이름을 생성
        firstName: '',
        lastName: ''
    });

    const { firstName, lastName } = inputs; // 비구조화 할당

    const onChange = (e) => {
        console.log(e.target);
        const {name, value} = e.target;
        setInputs({
            ...inputs,
            // name 키를 가진 values를 value로 설정
            [name]: value 
        })
    }

    // useRef() : 특정한 DOM을 선택할 때 사용하는 HOOk
    // document.getElementById() 와 비슷한 기능
    const nameInput = useRef();

    const onClick = () => {
        setInputs({
            firstName: '',
            lastName: ''
        })

        nameInput.current.focus();
    }

    return (
        <div>
            {/* name은 키 value는 값*/}
            <input
                type="text"
                name="firstName"
                onChange = {onChange}
                value={firstName}
                ref = {nameInput}
                placeholder="First Name"
            />
            <input
                type="text"
                name="lastName"
                onChange = {onChange}
                value={lastName}
                ref = {nameInput}
                placeholder="Last Name"
            />
            <button onClick = {onClick}>reset</button>
            <div>
                <b>이름 : {firstName} {lastName}</b>
            </div>
        </div>

    )
}

export default InputSample2;