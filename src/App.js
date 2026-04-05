import { useState } from 'react';
import PostItem from './components/PostItem';
import './styles/App.css'
import PostList from './components/PostList';


function App() {
  const [posts, setPosts] = useState([
    {id:1, title:'JavaScript', body:'description'},
    {id:2, title:'JavaScript', body:'description'},
    {id:3, title:'JavaScript', body:'description'},
    {id:4, title:'JavaScript', body:'description'},
    {id:5, title:'JavaScript', body:'description'},
  ])
   const [posts2, setPosts2] = useState([
    {id:1, title:'Pyton', body:'description'},
    {id:2, title:'Pyton', body:'description'},
    {id:3, title:'Pyton', body:'description'},
    {id:4, title:'Pyton', body:'description'},
    {id:5, title:'Pyton', body:'description'},
  ])
  return (
    <div className="App">
    <PostList posts={posts} title='Список постов1:'/>
    <PostList posts={posts2} title='Список постов2:'/>
    </div>
  );
}

export default App;