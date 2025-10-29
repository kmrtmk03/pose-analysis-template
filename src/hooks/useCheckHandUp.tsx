import { useMemo } from "react"
import usePoseMultiTrigger from "./usePoseMultiTrigger"
import { JointType } from "./usePoseDetection"

type CheckTriggerProps = {
  joints: JointType[]
}
const useCheckHandUp = (props: CheckTriggerProps) => {
  const { joints } = props

  // 右手の判定
  const { triggered: rightHandUp} = usePoseMultiTrigger({
    joints,
    conditions: [
      // 右手首が右肩より上か
      { target: 'right_wrist', reference: 'right_shoulder', axis: 'y', operator: '>' },
      // 右手首が右肩の外側か
      { target: 'right_wrist', reference: 'right_shoulder', axis: 'x', operator: '>' },
      // 右肘が右肩より上か
      { target: 'right_elbow', reference: 'right_shoulder', axis: 'y', operator: '>' },
    ],
  })

  // 左手の判定
  const { triggered: leftHandUp} = usePoseMultiTrigger({
    joints,
    conditions: [
      // 左手首が左肩より上か
      { target: 'left_wrist', reference: 'left_shoulder', axis: 'y', operator: '>' },
      // 左手首が左肩の外側か
      { target: 'left_wrist', reference: 'left_shoulder', axis: 'x', operator: '<' },
      // 左肘が左肩より上か
      { target: 'left_elbow', reference: 'left_shoulder', axis: 'y', operator: '>' },
    ],
  })

  // 両手の判定
  const bothHandsUp: boolean = useMemo(() => {
    return rightHandUp && leftHandUp
  }, [rightHandUp, leftHandUp])

  return { rightHandUp, leftHandUp, bothHandsUp}
}

export default useCheckHandUp