import NavBar from './components/NavBar'
import VideoCard from './components/VideoCard'
import videos from './data/videos'
import './App.css'

function App() {
  return (
    <>
      <NavBar />
      <div className="content">
        {videos.map((video, index) => (
          <VideoCard key={index} {...video} />
        ))}
      </div>
    </>
  )
}

export default App
