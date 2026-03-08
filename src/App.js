import Alert from './Alert';
import './App.css';
import Navbar from './Navbar';
import TextForm from './TextForm';
import React, {useState} from 'react'
import About from './About';
import{
    BrowserRouter as Router,
    Routes,
    Route
} from "react-router-dom";




function App() {
  const [mode, setMode] = useState('light');
  const toggleMode = () => {
      if(mode === 'dark'){
        setMode('light');
        document.body.style.backgroundColor= 'white';
        showAlert("Light Mode Enabled", "success");
        document.title = 'TextUtils - Light Mode';
       
      }
       if(mode === 'light'){
        setMode('dark');
           document.body.style.backgroundColor= '#042743';
           document.body.style.Color= 'white';
           showAlert("Dark Mode Enabled", "success");
           document.title = 'TextUtils - Dark Mode';
            setInterval(() => {
             document.title = 'Install TextUtils';
        }, 2000);
         setInterval(() => {
             document.title = 'TextUtils Amazing';
        }, 1500);
      }
  }

  const [alert, setAlert] = useState(null);
    const showAlert = (message, type) => {
        setAlert({
          msg: message,
          type: type
        })
        setTimeout(() => {
            setAlert(null);
        }, 1500);
    }
  return (
      <>
      <Router>
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <div className="container my-3" >
        <Routes>
          <Route exact path="/" element={<TextForm showAlert={showAlert} heading="Enter Text Here To Analyze" mode={mode}/>} />
          <Route exact path="/about" element={<About />} />
        </Routes>
      </div>
      </Router>
      
      
    </>
   
  );
}

export default App;
