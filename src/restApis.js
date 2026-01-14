import React, { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';

// ##Hooks
// useEffect
// useState

// useMemo
// useRef
// const mobiles = [];
function RestApis() {
    let name = "React Hooks";

const [listMobiles, setListMobiles ] = useState([]);

const fetchMobiles = () => {
  // Make an API call to fetch mobiles
  axios.get('http://localhost:5000/mobileslist')
    .then(response => {
      // Update state(listMobiles) with the fetched mobiles data from API
        setListMobiles(response.data); // const listMobiles = response.data
    })
    .catch(error => {
        console.error('Error fetching mobiles:', error);
    });
};
// Fetch mobiles when the component mounts/Initial render or loads
useEffect(() => {
    fetchMobiles();
}, []);

  return (
    <div>
      <h1>REST APIs</h1>
      <p>This is the REST APIs page.</p>
      <h2>Name:{name}</h2>
      List Of Mobiles:{listMobiles.length}
      {
         listMobiles && listMobiles.length > 0
         ? 
        (
          <ul>
            {
              listMobiles.map(
                (mobile, index) => (

                <li key={index}>
                  {mobile.id}- {mobile.brand} - {mobile.model}
                </li>
                )
              )
            }
          </ul>
        ) :
        (<p>No mobiles available.</p>)
      }
    </div>
  );
}
export default RestApis;