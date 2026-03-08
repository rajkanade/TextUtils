import React, {useState} from 'react'


export default function TextForm(props) {
  //---------------TEXT UTILS OPERATIONS START----------------------------
    const [text, setText]= useState('');
    const handleUpClick = () => {
            let text1 = text.toUpperCase();
            setText(text1)
            props.showAlert("Converted To Upper Case","success");
    }
    const handleLowerClick = () => {
        let text1 = text.toLowerCase();
        setText(text1)
        props.showAlert("Converted To Lower Case","success");
    } 
    const handleClear = () =>{
        setText("")
         props.showAlert("Text Cleared","success");
    }
    const handleDownload = ()=> {
      const blob = new Blob([text], {type: 'text/docx'}) //Create file data in memory (Blob)
      const url = URL.createObjectURL(blob)              //Convert it into a temporary URL
      const link = document.createElement('a')           //Create an anchor tag which makes url a link
      link.href = url                                    //Sets the anchor’s href attribute to the Blob URL.
      link.download = "test.docx"                        //When download button clicked, file downloaded as test.docx
      document.body.appendChild(link)                    // Add the link to page's body
      link.click()                                       //click() function downloads the file when clicked on download button
       props.showAlert("Text Downloaded","success");        
  }


  const handleCopy = () => {
    var text = document.getElementById("mybox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Text Copied","success");
  }

  const handleOnChange = (event) => {
            setText(event.target.value)
    }
  //---------------TEXT UTILS OPERATIONS END----------------------------

  //---------------ENABLING DARK MODE CONCEPT---------------------------
  const [myStyle, setMyStyle] = useState({
    color: 'black',
    backgroundColor: 'white'
  });

  const [btnText, setBtnText] = useState("Enable Dark Mode");
  
  const toggleStyle = () => {
      if(myStyle.color === 'white'){
          setMyStyle({
              color: 'black',
              backgroundColor: 'white', 
          });
          setBtnText("Enable Dark Mode")

      }
      else{
         setMyStyle({
              color: 'white',
              backgroundColor: 'black',
              border: '8px solid blue' 
          });
          setBtnText("Enable Light Mode")
      }

  }
    

  return (
    <>
    <div style={{color: props.mode==='dark'?'white':'black'}}> 
        <h1>{props.heading}</h1>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label"></label>
        <textarea className="form-control" value={text}  onChange={handleOnChange} style={{color: props.mode==='dark'?'blue':'black'}} id="mybox" rows="7"></textarea>
      </div>
      <button className="btn btn-primary mx-2" onClick={handleUpClick}>UpperCase</button>
      <button className="btn btn-primary mx-2" onClick={handleLowerClick}>LowerCase</button>
      <button className="btn btn-primary mx-2" onClick={handleDownload}>Download</button>
      <button className="btn btn-primary mx-2" onClick={toggleStyle}>{btnText}</button>
      <button className="btn btn-primary mx-2" onClick={handleCopy}>Copy</button>
      <button className="btn btn-primary mx-2" onClick={handleClear}>Clear</button>
      
      <div className="container my-5">
            <h3>Your Text Summary :</h3>
            <p>{text.split(" ").length} words & {text.length} characters</p>
            <p>{0.008 * text.split(" ").length} Minutes To Read</p>
            <h3>Preview :</h3>
            <p>{text.length>0?text:"Enter Text"}</p>
      </div>
    </div>
    </>
  )
}
