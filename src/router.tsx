import { createBrowserRouter, redirect } from 'react-router-dom'
import { QuizLayout } from '@/layouts/QuizLayout'
import Landing from '@/pages/Landing'
import QuizShell from '@/pages/QuizShell'
import LeadCapture from '@/pages/LeadCapture'
import Result from '@/pages/Result'

export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  {
    element: <QuizLayout />,
    children: [
      { path: '/diagnostico', element: <QuizShell /> },
      { path: '/seus-dados', element: <LeadCapture /> },
      { path: '/resultado', element: <Result /> },
    ],
  },
  {
    path: '/kitchen-sink',
    lazy: async () => {
      const mod = await import('@/pages/KitchenSink')
      return { Component: mod.default }
    },
  },

  {
    path: '/admin/login',
    lazy: async () => {
      const mod = await import('@/admin/pages/AdminLogin')
      return { Component: mod.default }
    },
  },
  {
    path: '/admin',
    lazy: async () => {
      const mod = await import('@/admin/layouts/AdminLayout')
      return { Component: mod.default }
    },
    children: [
      { index: true, loader: () => redirect('/admin/diagnosticos') },
      {
        path: 'diagnosticos',
        lazy: async () => {
          const mod = await import('@/admin/pages/AdminSubmissionsList')
          return { Component: mod.default }
        },
      },
      {
        path: 'diagnosticos/:id',
        lazy: async () => {
          const mod = await import('@/admin/pages/AdminSubmissionDetail')
          return { Component: mod.default }
        },
      },
    ],
  },
])
