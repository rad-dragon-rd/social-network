import './App.css';
import Header from './componets/header/header';
import Navbar from './componets/navbar/navbar';
import Profile from './componets/profile/profile';
import Dialogs from './componets/dialogs/dialogs';
import Friends from './componets/friends/friends';
import Populars from './componets/populars/populars';
import { Route, Routes } from 'react-router-dom';

function App(props) {
  return (
    <div className='main-div' id='main-div'>
        <div className='main-container'>
            <input type='checkbox' id='nav-togool-checkbox'/>
            <Header dispatch={props.dispatch}></Header>
            <Navbar></Navbar>
            <div className='main-wrapper'>
              <Routes>
                <Route path='/' element={<Profile postsItems={props.data.postsItems} profileData={props.data.profileData} dispatch={props.dispatch} />}></Route>
                <Route path='/profile' element={<Profile postsItems={props.data.postsItems} profileData={props.data.profileData} dispatch={props.dispatch}/>}></Route>
                <Route path='/dialogs' element={<Dialogs dialogMessages={props.data.dialogMessages} dialogNames={props.data.dialogNames}/>}></Route>
                <Route path='/friends' element={<Friends friendsData={props.data.friendsData}/>}></Route>
                <Route path='/popular' element={<Populars popularsData={props.data.popularsData}/>}></Route>
              </Routes>
            </div>
        </div>
    </div>
  );
}

export default App;
