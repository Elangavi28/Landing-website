import './Background.css'
import video from '../../assets/video1.mp4'
import image1 from '../../assets/image1.jpg'
import image2 from '../../assets/image2.jpg'
import image3 from '../../assets/image3.jpg'

function Background({playStatus,heroCount}) {

    if(playStatus){
        return (
            <video src={video} className='background fade-in'autoPlay loop muted typeof='video/mp4'></video>
        )
    }
    else if(heroCount ===0){
        return(
            <img src={image1} alt="" className='background fade-in'/>
        )
    }
     else if(heroCount ===1){
        return(
            <img src={image2} alt="" className='background fade-in'/>
        )
    }
    else if(heroCount ===2){
        return(
            <img src={image3} alt="" className='background fade-in'/>
        )
    }
  return
   <div>
    background
   </div>
}

export default Background