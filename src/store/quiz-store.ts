import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Answers, OptionId } from '@/types/quiz'
import type { Lead } from '@/types/lead'
import type { SlideDirection } from '@/components/quiz'

const STORAGE_KEY = 'techlub-quiz-v1'
const DEFAULT_TTL_MS = 1000 * 60 * 60 * 24 * 30 // 30 dias

interface QuizState {
  answers: Answers
  currentQuestionIndex: number
  direction: SlideDirection
  startedAt: number | null
  lead: Lead | null
  submissionId: string | null

  setAnswer: (questionId: string, optionId: OptionId) => void
  goNext: () => void
  goBack: () => void
  goTo: (index: number) => void
  setLead: (lead: Lead) => void
  setSubmissionId: (id: string | null) => void
  reset: () => void
  expireIfStale: (ttlMs?: number) => void
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      answers: {},
      currentQuestionIndex: 0,
      direction: 1,
      startedAt: null,
      lead: null,
      submissionId: null,

      setAnswer: (questionId, optionId) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: optionId },
          startedAt: state.startedAt ?? Date.now(),
        })),

      goNext: () =>
        set((state) => ({
          currentQuestionIndex: state.currentQuestionIndex + 1,
          direction: 1,
        })),

      goBack: () =>
        set((state) => ({
          currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1),
          direction: -1,
        })),

      goTo: (index) =>
        set({ currentQuestionIndex: Math.max(0, index), direction: 1 }),

      setLead: (lead) => set({ lead }),

      setSubmissionId: (id) => set({ submissionId: id }),

      reset: () =>
        set({
          answers: {},
          currentQuestionIndex: 0,
          direction: 1,
          startedAt: null,
          lead: null,
          submissionId: null,
        }),

      expireIfStale: (ttlMs = DEFAULT_TTL_MS) => {
        const { startedAt } = get()
        if (startedAt && Date.now() - startedAt > ttlMs) {
          get().reset()
        }
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state) => ({
        answers: state.answers,
        currentQuestionIndex: state.currentQuestionIndex,
        startedAt: state.startedAt,
        lead: state.lead,
        submissionId: state.submissionId,
      }),
    },
  ),
)

export const selectAnsweredCount = (s: QuizState) =>
  Object.keys(s.answers).length

export const selectHasProgress = (s: QuizState) =>
  Object.keys(s.answers).length > 0

export const selectIsQuizComplete = (s: QuizState) =>
  Object.keys(s.answers).length >= 20
