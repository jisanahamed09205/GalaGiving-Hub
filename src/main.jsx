import {createRoot} from 'react-dom/client'
import {createBrowserRouter} from 'react-router'
import {RouterProvider} from 'react-router/dom'
import {Store} from './store'
import {About,Auth,Crash,Gala,Galas,NotFound,Profile} from './pages'
import {Causes,Home,Impact,Involve,Layout} from './site'
import './styles.css'
const pages={'/galas':Galas,'/galas/:id':Gala,'/login':Auth,'/profile':Profile,'/about':About,'/causes':Causes,'/impact':Impact,'/get-involved':Involve,'*':NotFound}
const router=createBrowserRouter([{element:<Layout/>,errorElement:<Crash/>,children:[{index:true,Component:Home},...Object.entries(pages).map(([path,Component])=>({path,Component}))]}])
createRoot(document.getElementById('root')).render(<Store><RouterProvider router={router}/></Store>)
