


function ProfileData(props) {
  return (
      <div className='profile-data'>
        <div className='profile-data-left'>
          <img src={props.profileData.map((e)=>e.photo)} alt="" />
          <h1>{props.profileData.map((e)=>e.name)}</h1>
        </div>
        <div className='profile-data-right'>
          <p>Дата рождения: <span>{props.profileData.map((e)=>e.dateBirth)}</span></p>
          <p>Увлечения, хобби: <span>{props.profileData.map((e)=>e.hobby)}</span></p>
          <p>Описание о себе: <span>{props.profileData.map((e)=>e.description)}</span></p>
        </div>
      </div>
  );
}

export default ProfileData;