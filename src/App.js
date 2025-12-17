import './App.css';
import HomePage from './pages/HomePage';
import {Routes,Route} from 'react-router-dom';
import  "bootstrap/dist/css/bootstrap.min.css";
import EditPage from './pages/EditPage';
function App() {
  return (
    <div className="container">
      <h1>Meme Generator</h1>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/edit/" element={<EditPage/>}/>
      </Routes>
    </div>
  );
}

export default App;
