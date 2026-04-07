import { Routes, Route } from 'react-router-dom'
import { AuthPage } from '../../features/pages/AuthPage.jsx'

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/AuthPage' element={<AuthPage />} />
        </Routes>
    )
}