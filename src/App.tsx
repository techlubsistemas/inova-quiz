import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/router'
import { useQuizStore } from '@/store/quiz-store'

export default function App() {
  const expireIfStale = useQuizStore((s) => s.expireIfStale)

  useEffect(() => {
    expireIfStale()
  }, [expireIfStale])

  return <RouterProvider router={router} />
}
