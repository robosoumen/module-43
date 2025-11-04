import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {

    const user = useLoaderData();

    // console.log(user)
    const {website,name} = user;
    return (
        <div>
            <h2>User Details Here</h2>
            <h2>name: {name}</h2>
            <h3>website: {website}</h3>
        </div>
    );
};

export default UserDetails; 