import styles from "./Courses.module.css";
import DSA from "./DSA.png"
import React from "./React.png"
import AWS from "./AWS.png"

export const Courses = () => {
  return (
    <div>
      <div className={`horizontalCenter ${styles.popularCoursesHeading}`}>Popular Courses</div>
      <div className={styles.popularCourses}>
        <div>
         <a href="">
           <img src={DSA} alt="DSA" />
         </a>
        </div>
        <div>
         <a href="">
           <img src={React} alt="DSA" />
         </a>
        </div>
      </div>
      <div className={`horizontalCenter ${styles.popularCoursesHeading}`}>UpComing Courses</div>
      <div>
        <div className="horizontalCenter">
          <a href="">
            <img src={AWS} alt="AWS" />
          </a>
        </div>
      </div>
    </div>
  )
}