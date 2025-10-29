import styles from './skeleton.module.sass'
import { useEffect, useMemo, useState } from 'react'
import usePoseDetection from '../../hooks/usePoseDetection'
import useCheckHandUp from '../../hooks/useCheckHandUp'
import { DebugDisplay } from './DebugDisplay'
import { JointsList } from './JointsList'
import { HandEffect } from './HandEffect'

const Skeleton = () => {
  // ポーズ検出のベース
  const { videoRef, joints, start, stop } = usePoseDetection()

  const { rightHandUp, leftHandUp, bothHandsUp} = useCheckHandUp({joints})

  const [ counter, setCounter ] = useState<number>(0)

  // 右手首の座標をメモ化して不要な再計算を防ぐ
  const rightWrist = useMemo(() => {
    return joints.find((joint) => joint.name === 'right_wrist')
  }, [joints])

  // 左手首の座標をメモ化して不要な再計算を防ぐ
  const leftWrist = useMemo(() => {
    return joints.find((joint) => joint.name === 'left_wrist')
  }, [joints])

  useEffect(() => {
    if(rightHandUp) setCounter(counter => counter + 1)
  }, [rightHandUp])

  // 読み込み時にポーズ検出を開始する
  useEffect(() => {
    start()
    // 破棄
    return () => {
      stop()
    }
  }, [start, stop])
  
  return (
    <div className={styles.skeleton}>
      <DebugDisplay rightHandUp={rightHandUp} leftHandUp={leftHandUp} bothHandsUp={bothHandsUp} counter={counter} />
      <JointsList joints={joints} />
      
      {/* 右手首が検出されていれば常にエフェクトを表示し、手が上がっている状態を渡す */}
      {rightWrist && <HandEffect x={rightWrist.x} y={rightWrist.y} color="blue" isHandUp={rightHandUp} />}

      {/* 左手首が検出されていれば常にエフェクトを表示し、手が上がっている状態を渡す */}
      {leftWrist && <HandEffect x={leftWrist.x} y={leftWrist.y} color="red" isHandUp={leftHandUp} />}

      <video
        ref={videoRef}
        className={styles.videoBackground}
        playsInline
        muted />
    </div>
  )
}

export default Skeleton