import { useState } from "react";
const InputSample = () => {

    // input value 값의 변수 useState로 관리하기
    const [text, setText] = useState("");

    // const text = "";
    // text 변수에 input의 값이 들어오도록 추가적인 코드를 적어서 만들어야함
    // input의 값이 변경될 때마다 text 값을 변경하는 이벤트 핸들러 함수 필요
    // onChange => input의 상태가 변경될 때마다 실행

    const onChange = (e) => {
        console.log(e);
        console.log(e.target);
        console.log(e.target.value);

        setText(e.target.value);
    }

    return(
        <div className="inputSample">
            <input type="text" name="text" value={text} onChange={onChange}/>
            <input type="text" name="text" value ={text} onChange ={(e)=>setText(e.target.value)} />
            <button onClick={() => setText("")}>초기화</button>
            <div>
                <b>값 : {text}</b>
            </div>
        </div>
    )
}

export default InputSample;