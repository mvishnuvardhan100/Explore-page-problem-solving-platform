import styles from "./TopBar.module.css";

export const TopBar = () => {
  return (
    <div className={styles.topBar}>
      <div className="verticalCenter">
        <div className={styles.quickcoders}>QuickCoders</div>
      </div>
      <div className={styles.links}>
        <div className="verticalCenter">
          <div className={styles.linkedin}>
            <button>LinkedIn</button>
          </div>
        </div>
        <div className="verticalCenter">
          <div className={styles.linkedin}>
            <button>LeetCode</button>
          </div>
        </div>
      </div>
    </div>
  )
}