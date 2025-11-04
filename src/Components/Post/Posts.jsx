import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../Pos/Post';

const Posts = () => {

    const Posts = useLoaderData();
    return (
        <div>
            <h1>these is my posts: {Posts.length}</h1>

            <div>
                {
                    Posts.map(post => <Post key={post.id} post={post}></Post>)
                }
            </div>
        </div>
    );
};

export default Posts;