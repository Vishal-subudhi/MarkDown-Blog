import PostCard from "./PostCard"

function PostList({posts,onSelect,onDelete,activePost}){
    return(
        <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-white font-bold text-lg mb-4">Posts {posts.length}</h2>
            {posts.length===0 && (
                <p className="text-gray-400 text-sm text-center">No Posts Yet. Write your first post!</p>
            )}
        {posts.map(post=>(
            <PostCard
            key={post.id}
            post={post}
            onSelect={onSelect}
            onDelete={onDelete}
            isActive={activePost?.id===post.id}
            />
        ))}
    </div>
    )
}

export default PostList