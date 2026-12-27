import {createRoot} from 'react-dom/client'
import {createBrowserRouter} from 'react-router'
import {RouterProvider} from 'react-router/dom'
import {Store} from './store'
import {About,Auth,Crash,Gala,Galas,NotFound} from './pages'
import {Causes,Home,Impact,Involve,Layout} from './site'
import {ToastContainer} from 'react-toastify'
import './styles.css'
const pages={'/galas':Galas,'/galas/:id':Gala,'/login':Auth,'/about':About,'/causes':Causes,'/impact':Impact,'/get-involved':Involve,'*':NotFound}
const router=createBrowserRouter([{element:<Layout/>,errorElement:<Crash/>,HydrateFallback:()=><p className="center">Loading…</p>,children:[{index:true,Component:Home},{path:'/profile',lazy:async()=>({Component:(await import('./dashboard')).default})},...Object.entries(pages).map(([path,Component])=>({path,Component}))]}])
createRoot(document.getElementById('root')).render(<Store><RouterProvider router={router}/><ToastContainer position="bottom-right"/></Store>)
