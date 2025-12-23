import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Login from './pages/Login'

function App() {
    return (
        <BrowserRouter>
          <Routes>
            {/* <Route element={<Default />}> */}
              <Route path='/' Component={Home} />
              <Route path='/login' Component={Login} />
            {/* </Route> */}
          </Routes>
      </BrowserRouter>
    )
}
export default App
