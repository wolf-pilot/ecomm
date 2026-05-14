import React from 'react'

const Home = () => {
  return (
    <div>
      <h1>Welcome to the Home Page!</h1>
      <p>This is a simple React application with routing and state management.</p>
      <p>To navigate to the About page, click <a href="/about">here</a>.</p>
      <p>To see the state management in action, click <a href="/counter">here</a>.</p>
      <p>To see the routing in action, click <a href="/login">here</a> to navigate to the Login page.</p>
    </div>
  )
}

export default Home