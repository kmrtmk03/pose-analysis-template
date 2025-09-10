import { useMemo } from "react"
import usePoseMultiTrigger from "./usePoseMultiTrigger"
import { JointType } from "./usePoseDetection"

type CheckTriggerProps = {
  joints: JointType[]
}
const useCheckHandUp = (props: CheckTriggerProps) => {
  const {joints} = props

  // 右手の判定
  const { triggered: rightHandUp} = usePoseMultiTrigger({
    joints,
    conditions: [
      // 手首と肩
      { target: 'right_wrist', reference: 'right_shoulder' },
      // 肘と肩
      { target: 'right_elbow', reference: 'right_shoulder' },
    ],
  })

  // 左手の判定
  const { triggered: leftHandUp} = usePoseMultiTrigger({
    joints,
    conditions: [
      // 手首と肩
      { target: 'left_wrist', reference: 'left_shoulder' },
      // 肘と肩
      { target: 'left_elbow', reference: 'left_shoulder' },
    ],
  })

  // 両手の判定
  const bothHandsUp: boolean = useMemo(() => {
    return rightHandUp && leftHandUp
  }, [rightHandUp, leftHandUp])

  return { rightHandUp, leftHandUp, bothHandsUp}
}

export default useCheckHandUp