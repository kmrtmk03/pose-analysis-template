// usePoseDetection.ts
import { useRef, useState, useCallback } from 'react'
import * as poseDetection from '@tensorflow-models/pose-detection'
import '@tensorflow/tfjs-backend-webgl'

// 関節の型定義
export type JointType = {
  name: string; // 関節名
  x: number;    // x座標 (-1から1の範囲)
  y: number;    // y座標 (-1から1の範囲)
}

/**
 * TensorFlow.jsのPose Detectionを利用して、カメラ映像から姿勢を検出するためのカスタムフック
 * @returns {object} videoRef, joints, start, stop
 */
const usePoseDetection = () => {
  // ビデオ要素への参照
  const videoRef = useRef<HTMLVideoElement>(null)
  // 検出された関節の情報を保持するstate
  const [joints, setJoints] = useState<JointType[]>([])
  // requestAnimationFrameのIDを保持するための参照
  const animationFrameId = useRef<number | undefined>(undefined)
  // MediaStreamのインスタンスを保持するための参照
  const mediaStream = useRef<MediaStream | null>(null)
  // PoseDetectorのインスタンスを保持するための参照
  const detectorRef = useRef<poseDetection.PoseDetector | null>(null)

  /**
   * 姿勢検出を開始する関数
   */
  const start = useCallback(async () => {
    // カメラ映像を取得
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user' }, // フロントカメラを使用
      audio: false,
    })
    mediaStream.current = stream
    // video要素にストリームをセットして再生
    if (videoRef.current) {
      videoRef.current.srcObject = stream
      await videoRef.current.play()
    }

    // 姿勢検出モデル(BlazePose)をロード
    const detector = await poseDetection.createDetector(
      poseDetection.SupportedModels.BlazePose,
      {
        runtime: 'mediapipe', // MediaPipeランタイムを使用
        solutionPath: 'https://cdn.jsdelivr.net/npm/@mediapipe/pose', // MediaPipeのソリューションパス
        modelType: 'full', // モデルのタイプ
      } as poseDetection.BlazePoseMediaPipeModelConfig
    )
    detectorRef.current = detector
    // 検出ループを開始
    detect(detector)
  }, [])

  /**
   * 姿勢検出を停止し、リソースを解放する関数
   */
  const stop = useCallback(() => {
    console.log('[stop] Called')
  
    // アニメーションフレームをキャンセル
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current)
      animationFrameId.current = undefined
      console.log('[stop] Animation frame cancelled')
    }
  
    // ビデオを停止し、ソースをクリア
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.srcObject = null
      console.log('[stop] Video element cleared')
    }
  
    // カメラのトラックを停止
    if (mediaStream.current) {
      mediaStream.current.getTracks().forEach((track) => {
        console.log(`[stop] Stopping track: ${track.kind}`)
        track.stop()
      })
      mediaStream.current = null
    }
  
    // 検出器を破棄
    if (detectorRef.current) {
      detectorRef.current.dispose()
      detectorRef.current = null
      console.log('[stop] Detector disposed')
    }
  }, [])
  
  /**
   * 継続的に姿勢を検出する関数
   * @param detector - PoseDetectorのインスタンス
   */
  const detect = async (detector: poseDetection.PoseDetector) => {
    // 毎フレーム実行されるループ関数
    const loop = async () => {
      // video要素が利用可能か確認
      if (videoRef.current && videoRef.current.readyState === 4) {
        // 姿勢を推定
        const poses = await detector.estimatePoses(videoRef.current)
        // 姿勢が1つ以上検出された場合
        if (poses.length > 0) {
          const videoWidth = videoRef.current.videoWidth
          const videoHeight = videoRef.current.videoHeight

          // 検出されたキーポイントを処理
          const points = poses[0].keypoints
            // スコアが0.5より大きいキーポイントのみをフィルタリング
            .filter((kp) => kp.score && kp.score > 0.5)
            // 座標を-1から1の範囲に正規化
            .map((kp) => ({
              name: kp.name ?? '',
              x: -((kp.x / videoWidth) * 2 - 1), // ビデオの反転に合わせてx座標も反転
              y: -((kp.y / videoHeight) * 2 - 1), // y座標は上下反転
            }))

          // stateを更新して再描画をトリガー
          setJoints(points)
        }
      }
      // 次のフレームでloopを再帰的に呼び出す
      animationFrameId.current = requestAnimationFrame(loop)
    }
    loop()
  }

  // フックの利用者に提供する値を返す
  return { videoRef, joints, start, stop }
}

export default usePoseDetection
