import About from './portfolio/About';
import logo from './logo.svg';

import Mainpage from './portfolio/Mainpage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Projects from './portfolio/Projects';
import Profile from './portfolio/Profile';

function App() {
  return (
    <div className="App">
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Mainpage/>}></Route>
      <Route path='/profile' element={<Profile/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/projects' element={<Projects/>}></Route>
    </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;