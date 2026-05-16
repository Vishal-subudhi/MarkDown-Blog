import { useState, useEffect } from 'react'
import Preview from './components/Preview'
import PostList from './components/PostList'
import PostCard from './components/PostCard'
import Navbar from './components/Navbar'
import Editor from './components/Editor'


function App() {
  const [posts,setPosts]=useState(()=>{
    const saved= localStorage.getItem("posts")
    return saved ? JSON.parse(saved):[]
  })
  const [activePost, setActivePost]=useState(null)
  const [content, setContent] =useState("")
  const [title, setTitle] =useState("")

  useEffect(()=>{
    localStorage.setItem("posts",JSON.stringify(posts))
  },[posts])

  const savePost =()=>{
    if(!title || !content) return

    if(activePost){
      setPosts(posts.map
        (p=> p.id === activePost.id 
          ? {...p,title,content}:p))
      setActivePost(null)
    }else{
    const newPost={
      id:Date.now(),
      title,
      content,
      date:new Date().toLocaleDateString()
    }
    setPosts([...posts,newPost])
  }
    setTitle("")
    setContent("")
    setActivePost(null)
  }

  const deletePost = (id) => {
    setPosts(posts.filter(p=>p.id !==id))
    if(activePost?.id===id){
      setActivePost(null)
      setTitle("")
      setContent("")
    }
  }

  const selectPost =(post)=>{
    setActivePost(post)
    setTitle(post.title)
    setContent(post.content)
  }


  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar brand="MarkDown Blog" links="#"/>
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
        <PostList 
        posts={posts}
        onSelect={selectPost}
        onDelete={deletePost}
        activePost={activePost}
        />
        </div>
      <div className="lg:col-span-2 flex flex-col gap-4">
        <Editor
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        onSave={savePost}
        />
        <Preview content={content}/>
      </div>
    </div>
  </div>
  )
}

export default App
