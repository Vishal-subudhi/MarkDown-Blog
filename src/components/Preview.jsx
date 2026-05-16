import ReactMarkdown from 'react-markdown'

function Preview({content}){
    return(
        <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Preview</h2>
                <div className="prose prose-invert max-w-none text-gray-300">
                    <ReactMarkdown>{content}</ReactMarkdown>
                </div>
        </div>
    )
}

export default Preview