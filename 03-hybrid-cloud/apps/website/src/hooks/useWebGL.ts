import { useEffect, useState } from 'react'

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

export function useWebGL() {
  const [supported, setSupported] = useState(false)
  useEffect(() => setSupported(detectWebGL()), [])
  return supported
}
