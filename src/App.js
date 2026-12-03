import logo from './logo.svg';
import './App.css';
import Header from './componets/header/header';
import Navbar from './componets/navbar/navbar';
import Profile from './componets/profile/profile';
import Dialogs from './componets/dialogs/dialogs';
import Friends from './componets/friends/friends';
import { Route, Routes } from 'react-router-dom';

function App(props) {
  return (
    <div className='main-div'>
        <div className='main-container'>
            <input type='checkbox' id='nav-togool-checkbox'/>
            <Header onHeaderChange={props.onHeaderChange}></Header>
            <Navbar></Navbar>
            <div className='main-wrapper'>
              <Routes>
                <Route path='/' element={<Profile postsItems={props.data.postsItems} profileData={props.data.profileData} addDataPost={props.addDataPost} onPostChange={props.onPostChange} />}></Route>
                <Route path='/profile' element={<Profile postsItems={props.data.postsItems} profileData={props.data.profileData} addDataPost={props.addDataPost} onPostChange={props.onPostChange}/>}></Route>
                <Route path='/dialogs' element={<Dialogs dialogMessages={props.data.dialogMessages} dialogNames={props.data.dialogNames}/>}></Route>
                <Route path='/friends' element={<Friends friendsData={props.data.friendsData}/>}></Route>
              </Routes>
            </div>
        </div>
    </div>
  );
}

export default App;
