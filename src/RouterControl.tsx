import { Route, Routes } from 'react-router-dom'
import Login from './components/pages/Login'
import Register from './components/pages/Register'
import ForgotPassword from './components/pages/ForgetPassword'
import { DashboardPage } from './components/pages/Dashboard'

export default function RouterControl() {
  return (
    <Routes>
    <Route path='/' element={<h1>welcome</h1>}/>
    <Route path='/Dashboard' element={<DashboardPage/>}/>
    <Route path='/auth'>
        <Route index element={<Login/>}/>
        <Route path='register' element={<Register/>}/>
        <Route path='forget_password' element={<ForgotPassword/>}/>
    </Route>

    </Routes>
  )
}
