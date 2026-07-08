import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'

import CreatPost from './pages/CreatPost.jsx'
import Feed from './pages/Feed.jsx'


function App() {
  return (
   <Router>
     <Routes>
       <Route path="/" element={<div>Hello World</div>} />
       <Route path="/about" element={<div>About Us</div>} />
       <Route path="/feeds" element={<Feed />} />
       <Route path="/create-post" element={<CreatPost />} />
     </Routes>
   </Router>
  )
}

export default App
