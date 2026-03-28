import styles from "./HeroSection.module.css";
import mainVideoImg from './MainVideo.jpg';

export const HeroSection = () => {
  return (
    <div>
      <div className={`horizontalCenter ${styles.msg}`}>Click on the image bellow to know</div>
      <div className={`horizontalCenter ${styles.img}`}>
        <a href="">
         <img src={mainVideoImg} alt="intro" className={styles.mainVideo}/>
        </a>
      </div>
    </div>
  )
}