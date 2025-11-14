import { useState } from "react";
const Counter = () => {
    // onClick = {함수명} : 클릭 이벤트 실행
    // 가상 DOM에서 변경되는 값을 관리 HOOK
    // useState() : 변수의 상태를 관리하는 훅

    const [number, setNumber] = useState(0);
    const onIncrease = () => {
        console.log('+ 버튼 클릭');
        if (number >= 10) return;
        setNumber(number + 1);
    }
    const onDecrease = () => {
        console.log('- 버튼 클릭');
        if (number <= 0) return;
        setNumber(number - 1);
    }

    return (
        <div className="Counter">
            <h1>{number}</h1>
            <button onClick={onIncrease}>+</button>
            <button onClick={onDecrease}>-</button>
        </div>
    )
}

export default Counter;