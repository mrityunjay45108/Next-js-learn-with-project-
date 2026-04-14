import React from 'react'
export default function Users() {
const fetchData = async () => {
 const res=await fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(data => console.log(data))
}
  return( <div>
    
    
    
    
    <h1>Users Page</h1>
    </div>)
}