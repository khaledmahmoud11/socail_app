
import { createBrowserRouter, RouterProvider} from 'react-router'
import './App.css'
import AuthLayout from './Layouts/AuthLayout/AuthLayout'
import Login from './Pages/Auth/Login/Login'
import MainLayout from './Layouts/MainLayout/MainLayout'
import NewsFeed from './Pages/NewsFeed/NewsFeed'
import UserPosts from './Pages/UserPosts/UserPosts'
import NotFound from './Pages/NotFound/NotFound'
import Register from './Pages/Auth/Register/Register'
import AuthProdectedRoutes from './Component/ProtectedRoutes/AuthProdectedRoutes'
import AppProdectedRoutes from './Component/ProtectedRoutes/AppProdectedRoutes'
import PostDetails from './Pages/PostDetails/PostDetails'
import Profile from './Pages/Profile/Profile'
import Settings from './Pages/Settings/Settings'

function App() {
  let routes = createBrowserRouter([
    {path:"/",element:<MainLayout /> , children:[
      {index:true , element: <AppProdectedRoutes> <NewsFeed /> </AppProdectedRoutes>},
      {path:"profile" , element: <AppProdectedRoutes> <Profile /> </AppProdectedRoutes>},
      {path:"settings" , element: <AppProdectedRoutes> <Settings /> </AppProdectedRoutes>},
      {path:"postDetails/:id" , element: <AppProdectedRoutes> <PostDetails /> </AppProdectedRoutes>},
      {path:"*" , element: <NotFound />},
    ]},
    {path:"/",element:<AuthLayout /> , children:[
      {path:"login",element: <AuthProdectedRoutes>  <Login /> </AuthProdectedRoutes>},
      {path:"register",element: <AuthProdectedRoutes>  <Register/> </AuthProdectedRoutes>},
    ]}
  ])

  return (
    <>
        <RouterProvider router={routes} ></RouterProvider>
    </>
  )
}

export default App
