import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import Root from './Components/Root/Root.jsx'
import Home from './Components/Home/Home.jsx'
import Mobiles from './Components/Mobiles/Mobiles.jsx'
import Users from './Components/Users/Users.jsx'
import Users2 from './Components/Users2/Users2.jsx'
import UserDetails from './Components/UserDetails/UserDetails.jsx'
import Posts from './Components/Post/Posts.jsx'
import PostDetail from './Components/Postdetail/PostDetail.jsx'

const usersPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());


// import { createBrowserRouter } from "react-router";
// import { RouterProvider } from "react-router/dom";


// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <div>Hello from react Router</div>
//   }
// ])

const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: Root,
      children: [
        {index: true, Component: Home},
        {path:'mobiles',Component: Mobiles},
        {path:'laptops',Component: Root},
        {path:'tablets',Component: Home},
        {path: 'users',
          loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
           Component: Users},
           {
            path: 'users2',
            element: <Suspense fallback={<span>loading.....</span>}>
                <Users2 usersPromise={usersPromise}></Users2>
            </Suspense>
           },
           {
            path: 'users/:userId',
            loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
            Component: UserDetails
           },
           {
            path: 'posts',
            loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
            Component: Posts
           },
           {
            path: 'posts/:postId',
            loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
            Component: PostDetail
           },
           
      ]
    },
    {
      path: 'about',
      element: <div>About Me Here</div>
    },
    {
      path: 'app',
      Component: App
    },
    {
            path: '*',
            element: <h3>Not Found: 404 status</h3>
           }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <RouterProvider router={router}></RouterProvider> */}
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
