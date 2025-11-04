import React, { use } from 'react';

const   Users2 = ({usersPromise}) => {
    const users = use(usersPromise);
    console.log('users 2 promise data loading here',users)
    return (
        <div>
            <p>this is a user 2 page</p>
        </div>
    );
};

export default Users2;