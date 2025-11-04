import React, { useState } from 'react';
import { Suspense } from 'react';
import { Link } from 'react-router';
import UserDetails2 from '../UserDetails2/UserDetails2';

const User = ({user}) => {
    const [showInfo, setShowInfo] = useState(false);
    const {id, name, username, email} = user;

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then(res => res.json());

    const userStyle ={
        border:'2px solid red',
        borderRadius: '20px',
        padding: '10px',
        margin:'10px'
    }
    return (
        <div style={userStyle}>
            <h1>hello user here</h1>
             <h3>name:{name}</h3>
             <p>description:{username}</p>
             <p>email:{email}</p>
             <Link to={`/users/${id}`}>Show Details</Link>
             <button onClick={() => setShowInfo(!showInfo)}>{showInfo ? 'hide' : 'Details'} info</button>
             {
                showInfo && <Suspense fallback={<span>Loading...</span>}>
                    <UserDetails2 userPromise={userPromise}></UserDetails2>
                </Suspense>
             }
        </div>
    );
};

export default User;