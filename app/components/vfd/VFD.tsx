import styles from "./vfd.module.css";

interface VFDProps {
    children: React.ReactNode;
}

function VFD({ children }: VFDProps) {

    return(
        <div className={styles.vfdMain}>
            <div className={styles.vfdHead}>
                KITSU // VFD - model_me2
            </div>
            <div className={styles.mainFrame}>
                <div className={styles.frameInner}>
                    <div className={`${styles.wall} ${styles.wallTop}`}></div>
                    <div className={`${styles.wall} ${styles.wallRight}`}></div>
                    <div className={`${styles.wall} ${styles.wallBottom}`}></div>
                    <div className={`${styles.wall} ${styles.wallLeft}`}></div>
                    <div className={styles.screen}>
                        <div className={styles.screenFrame}>
                            <div className={styles.screenContent}>
                                { children }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VFD;