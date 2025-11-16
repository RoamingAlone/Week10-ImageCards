import { useState } from 'react'

export default function ImageCard({
  url, title, description, author, datetime,
  onGlobalLike, onGlobalDislike
}) {
  // Per-image state
  const [likes, setLikes] = useState(0)
  const [dislikes, setDislikes] = useState(0)
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState([])

  const cardStyle = {
    width: '100%',
    maxWidth: '380px',
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '16px',
    textAlign: 'center',
    boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
  }

  const imgStyle = {
    width: '100%',
    height: 'auto',
    borderRadius: '10px',
    marginBottom: '10px',
    objectFit: 'cover',
  }

  const rowStyle = { margin: '6px 0' }
  const counterRow = { display: 'inline-flex', gap: '12px', alignItems: 'center', margin: '8px 0' }
  const btn = { padding: '6px 10px', borderRadius: '8px', border: '1px solid #ccc', cursor: 'pointer' }
  const inputRow = { display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '10px' }
  const input = { padding: '6px 8px', borderRadius: '8px', border: '1px solid #ccc', width: '70%' }
  const ulStyle = { listStyle: 'disc', textAlign: 'left', margin: '10px auto 0', paddingLeft: '22px', maxWidth: '90%' }

  function handleLike() {
    setLikes(n => n + 1)
    onGlobalLike?.()
  }

  function handleDislike() {
    setDislikes(n => n + 1)
    onGlobalDislike?.()
  }

  function addComment() {
    const text = commentText.trim()
    if (!text) return
    setComments(arr => [...arr, text])
    setCommentText('')
  }

  function addCommentOnEnter(e) {
    if (e.key === 'Enter') addComment()
  }

  return (
    <div style={cardStyle}>
      <img src={url} alt={title} style={imgStyle} />
      <h3 style={rowStyle}>{title}</h3>
      <p style={rowStyle}>{description}</p>
      <p style={rowStyle}><strong>Author:</strong> {author}</p>
      <p style={rowStyle}><em>{datetime}</em></p>

      {/* per-image like/dislike */}
      <div style={counterRow}>
        <button style={btn} onClick={handleLike}>👍 Like</button>
        <span><strong>{likes}</strong></span>
        <button style={btn} onClick={handleDislike}>👎 Dislike</button>
        <span><strong>{dislikes}</strong></span>
      </div>

      {/* comments */}
      <div style={inputRow}>
        <input
          style={input}
          placeholder="Add a comment"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          onKeyDown={addCommentOnEnter}
        />
        <button style={btn} onClick={addComment}>Add</button>
      </div>

      {comments.length > 0 && (
        <ul style={ulStyle}>
          {comments.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      )}
    </div>
  )
}
