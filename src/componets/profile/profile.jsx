import './profile.css';
import Posts from './posts/posts';
import ProfileData from './profileData/profiledata';

function Profile(props) {
  return (
    <div className='profile'>
      <ProfileData 
       profileData={props.profileData}
      />
      <Posts 
       postsItems={props.postsItems}
       addDataPost={props.addDataPost}
       onPostChange={props.onPostChange}
       />
    </div>
  );
}

export default Profile;