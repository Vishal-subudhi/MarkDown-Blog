function PostCard({post,onSelect,onDelete,isActive}){
    return(
        <div className={`p-4 rounded-lg mb-2 cursor-pointer border 
            ${isActive ? "bg-purple-700 border-purple-500":"bg-gray-700 border-gray-600 hover:bg-gray-600"}`}>
            <div onClick={()=>onSelect(post)}>
                <h3 className="text-white font-medium text-sm">{post.title}</h3>
                <p className="text-gray-400 text-xs mt-1">{post.date}</p>    
            </div>
            <div>
            <button onClick={()=>onDelete(post.id)}
            className="text-red-400 text-xs hover:text-red-300 mt-2">Delete</button>
            </div>
        </div>
    )
}

export default PostCard