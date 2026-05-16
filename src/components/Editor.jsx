import ReactMarkdown from 'react-markdown'

function Editor({title, setTitle, content, setContent, onSave}){

    const wordCount= content.trim()===""?0:content.trim().split(/\s+/).length

    return(
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col gap-4">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <input
        type="text"
        placeholder='Post title..'
        value={title}
        onChange={(e)=> setTitle (e.target.value)}
        className="bg-gray-700 text-white rounded-lg px-4 py-2 border 
        border-gray-600 focus:outline-none focus:border-purple-500"
        />
        <textarea placeholder='Write your Markdown here...
        # Heading
        **bold** _italic_
        - list item'
        value={content}
        onChange={(e)=>setContent(e.target.value)}
        row={20}
        className="bg-gray-700 text-white py-2 px-4 rounded-lg border border-gray-600 focus:outline-none 
        focus:border-purple-500 resize-none font-mono text-sm h-96"
        />
        <p className="text-gray-400 text-xs text-right">{wordCount} words</p>

        <button onClick={onSave} className="bg-purple-600 text-white py-2 px-6 rounded-lg 
        hover:bg-purple-700 transition-colour font-medium self-end">Save Post</button>
        </div>
    )
}

export default Editor