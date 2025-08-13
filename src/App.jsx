import HomeNav from './HomeNav';
import Silder from './Silder';
import UserData from './UserData';

function App(props) {
  return (
    <div>
     <HomeNav/>
     <Silder/>
       <h1 className="text-center">Hello To Bootstrap</h1>
      <UserData/>
    </div>
  );
}

export default App;

