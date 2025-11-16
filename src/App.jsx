import { useState } from 'react'
import ImageCard from './ImageCard'

export default function App() {
  const [globalLike, setGlobalLike] = useState(0)
  const [globalDislike, setGlobalDislike] = useState(0)

  const addGlobalLike = () => setGlobalLike((n) => n + 1)
  const addGlobalDislike = () => setGlobalDislike((n) => n + 1)


  const images = [
    {
      url: 'https://picsum.photos/300/200?1',
      title: 'Morning Dew',
      description: 'A serene morning scene.',
      author: 'Jane Smith',
      datetime: '2025-10-20',
    },
    {
      url: 'https://picsum.photos/300/200?2',
      title: 'Urban Light',
      description: 'City lights at dusk.',
      author: 'John Doe',
      datetime: '2025-10-21',
    },
    {
      url: 'https://picsum.photos/300/200?3',
      title: 'Ocean Breeze',
      description: 'Waves hitting the shore.',
      author: 'Lisa Ray',
      datetime: '2025-10-22',
    },
    {
      url: 'https://picsum.photos/300/200?4',
      title: 'Autumn Path',
      description: 'Leaves covering the forest trail.',
      author: 'Mark Lee',
      datetime: '2025-10-23',
    },
    {
      url: 'https://picsum.photos/300/200?5',
      title: 'Night Sky',
      description: 'Stars above the mountain.',
      author: 'Emily Chen',
      datetime: '2025-10-24',
    },
    {
      url: 'https://picsum.photos/300/200?6',
      title: 'Golden Hour',
      description: 'Sunset over the valley.',
      author: 'Alex Park',
      datetime: '2025-10-25',
    },
  ];

    const pageStyle = {
    textAlign: 'center',
    padding: '20px',
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    padding: '20px',
    justifyItems: 'center',
  }

  const summaryStyle = {
    display: 'inline-flex',
    gap: '16px',
    padding: '8px 14px',
    border: '1px solid #ddd',
    borderRadius: '12px',
    marginTop: '10px',
    fontSize: '14px',
  }

  return (
    <div style={pageStyle}>
      <h1>Week 10 Image Cards</h1>

      <div style={summaryStyle}>
        <div>👍 Global Likes: <strong>{globalLike}</strong></div>
        <div>👎 Global Dislikes: <strong>{globalDislike}</strong></div>
      </div>

      <div style={gridStyle}>
        {images.map((img, i) => (
          <ImageCard
            key={i}
            url={img.url}
            title={img.title}
            description={img.description}
            author={img.author}
            datetime={img.datetime}
            onGlobalLike={addGlobalLike}
            onGlobalDislike={addGlobalDislike}
          />
        ))}
      </div>
    </div>
  );
}

