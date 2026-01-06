
import './App.css';

function App() {
 
  const details = [
    {id:1,role:"admin",name:"john"},
    {id:2,role:"user",name:"ben"},
    {id:3,role:"admin",name:"alena"}
  ]
  
  function UIadmin(){
    details.filter((value)=>{
      return value.role ==="admin" ? value.name : "not present"
    })
  }



  return (
    <div className="App">
    <UIadmin/>
    </div>
  );
}

export default App;
