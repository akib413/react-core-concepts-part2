import Counter from './counter'
import Batsman from './Batsman'
import Users from './Users'
import Friends from './Friends'
import Posts from './Posts'
import Comments from './Comments'
import './App.css'
import { Suspense } from 'react'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())

const fetchFriends = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}

const fetchPosts = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json()
}

const fetchComments = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/comments')
  return res.json()
}

function App() {

  const friendsPromise = fetchFriends()

  const postsPromise = fetchPosts()

  const commentsPromise = fetchComments()

  function handleClick() {
    alert('I am clicked')
  }

  const handleClick3 = () => {
    alert('clicked 3')
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5
    alert(newNum)
  }

  return (
    <>
      <h1>Vite + React</h1>

      <Suspense fallback = {<h3>Comments are loading...</h3>}>
        <Comments commentsPromise = {commentsPromise}></Comments>
      </Suspense>

      <Suspense fallback = {<h4>Posts are coming...</h4>}>
        <Posts postsPromise = {postsPromise}></Posts>
      </Suspense>
      
      <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>

      <Suspense fallback={<h3>Friends are coming for treat...</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>CLick Me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}>CLick Me</button>
      <button onClick={handleClick3}>Click Me</button>
      <button onClick={() => alert('click 4')}>click me 3</button>
      <button onClick={() => handleAdd5(7)}>Click Add 5</button>
      {/* <button onclick="handleClick()">CLick Me</button> */}
    </>
  )
}

export default App
