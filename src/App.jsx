import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import { useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState("")
  const [task, setTask] = useState([])
  const [dark, setDark] = useState(false)

  const handletheme = () => {
    setDark(!dark)
  }

  const handleClick = () => {
    if (data.length == 0) {
      return;
    }
    setTask([data, ...task])
    setData("")
  }

  const handleDelete = (index) => {
    setTask(task.filter((_, i) => i !== index))
  }

  return (
    <>
      <div className="container-fluid py-3"
        style={{
          height: "100vh",
          background: dark ? "black" : "white",
          color: dark ? "white" : "black"
        }}
      >
        <div className='box my-3 pb-3' style={{
          border: dark ? "1px solid #b8b8b6" : "1px solid black",
          borderRadius: "5px"
        }}>
          <Navbar>
            <Container>
              <Navbar.Brand href="#"><h2 className='border-bottom border-2' style={{color : dark ? 'white' : 'black'}}>Todo App</h2></Navbar.Brand>
              <button className='btn' onClick={handletheme}>{dark ? (<><i className="fa-solid fa-sun" style={{ color: "#FFD43B" }}></i> <span className='text-light'></span></>) : <><i className="fa-solid fa-moon"></i><span></span></>}</button>
            </Container>
          </Navbar>
          <div className='container'>
            <div className='d-flex gap-2 justify-content-center'>
              <input type="text" value={data} onChange={(e) => { setData(e.target.value) }} className='p-2 form-control w-100 w-md-50' placeholder='Enter Task for Today!' />
              <Button className='btn btn-success' type='submit' onClick={handleClick}>Submit</Button>
            </div>
            <div className='pt-3'>
              {task.map((n, i) => (
                <li key={i} className='d-flex justify-content-between align-items-center p-2 my-2'
                  style={{
                    border: dark ? "1px solid #b8b8b6" : "1px solid black",
                    borderRadius: "5px"
                  }}>
                  {n}
                  <div className='d-flex gap-2'>
                    <Button className='btn' style={{background:"transparent",border:0}} onClick={() => { handleDelete(i) }}><i className="fa-solid fa-trash-can" style={{ color: "#ff0000" }}></i></Button>
                  </div>
                </li>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
