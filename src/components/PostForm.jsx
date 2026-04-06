import { useState } from "react";
import { MyButton } from "./UI/button/MyButton";
import { MyInput } from "./UI/input/MyInput";

function PostForm({create}) {
      const [post, setPost] = useState({
      body:'',
      title:''
  })

  
  const addNewPost = (e) => {
    e.preventDefault();
    const newPost = {
        ...post, id:Date.now()
    }
    create(newPost)
    // setPosts([...posts, {...post, id:Date.now()}])
    setPost({title:'', body:''})
  }

    return (  
            <form>
      <MyInput 
          value= {post.title}
          type="text"
          placeholder='Название поста'
          onChange= {e => setPost({...post, title: e.target.value})}
      />
      <MyInput 
          value = {post.body}
          type="text" 
          placeholder='Описание поста'
          onChange= {e => setPost({...post, body: e.target.value})}
           />
      <MyButton onClick={addNewPost}>Создание поста </MyButton>
    </form>
    );
}

export default PostForm;