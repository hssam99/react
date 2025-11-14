// function Start() {
//     return (
//         <div className="Start">
//             <h2>Start.jsx area</h2>
//         </div>
//     )
// }

// 다른 방법
const Start = () => {

    const name = 'Tiffany';

    // 스타일 객체 선언
    const style = {
        color: 'blue',
        backgroundColor: 'lightgray',
        padding: '10px',
        borderRadius: '8px'
    }


    return (
        <div className="Start">
            {/* 안쪽 가상 DOM 영역 주석 */}
            <h2>{name} Hello Start.jsx area</h2>
            <h2 style = {style}>{name} 반갑습니다</h2>
        </div>
    )
}

// Start 펑션을 내보내겠습니다
export default Start;