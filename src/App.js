import { useRef, useState } from 'react';
import './styles/App.css'
import PostList from './components/PostList';
import MyInput from './components/UI/input/MyInput';
import MyButton from './components/UI/button/MyButton';


function App() {
  const [posts, setPosts] = useState([
    {id:1, title:'JavaScript', body:'description'},
    {id:2, title:'JavaScript', body:'description'},
    {id:3, title:'JavaScript', body:'description'},
  ]);
  const [title, setTitle] = useState('');
    
  const bodyInputRef = useRef();
  const addNewPost = (e) => {
    e.preventDefault();
    console.log(title);
    console.log(bodyInputRef.current.value)
  }
  return (
    <div className="App">
    <form>
      <MyInput 
          value= {title}
          type="text"
          placeholder='Название поста'
          onChange= {e => setTitle(e.target.value)}
      />
      <MyInput 
          type="text" 
          placeholder='Описание поста'
          ref = {bodyInputRef}
           />
      <MyButton onClick={addNewPost}>Создание поста </MyButton>
    </form>
    <PostList posts={posts} title = 'Посты про JS'/>
    </div>
  );
}

export default App;