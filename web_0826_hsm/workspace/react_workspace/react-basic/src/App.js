import './App.css';
import Hello from './components/Hello';
import Start from './components/Start'; 
import HelloProps from './components/HelloProps';
import Counter from './components/Counter';
import InputSample from './components/InputSample';
import InputSample2 from './components/InputSample2';
import UserList from './components/user/UserList';
import UserList2 from './components/user/UserList2';
// 새로 만드는거 지원 중단해서 import 구문으로 불러오기

function App() {
  return (
    <div className="App">
      <h1>Hello React World~!!</h1>
      {/*  Hello component */}
      <Start />
      <Hello />
      <Hello />
      <HelloProps name="react" color="blue"/>
      <hr />
      <Counter />
      <hr />
      <InputSample />
      <InputSample2 />
      <br /><br /><br /><br /><br /><br /><br />
      {/* <UserList /> */}
      <UserList2 />

    </div>
  );
}

export default App;
