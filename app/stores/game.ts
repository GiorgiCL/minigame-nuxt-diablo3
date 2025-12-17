import { defineStore } from 'pinia'

type Status = 'idle' | 'running' | 'finished'
type Difficulty = 'easy' | 'normal' | 'hard'

export const useGameStore = defineStore('game', {
    state: () => ({
        score: 0,
        timeLeft: 0,
        status: 'idle' as Status,
        highScore: 0,
        difficulty: 'normal' as Difficulty,
        gamesPlayed: 0,
        scoreHistory: [] as number[],
        timer: null as number | null  // Changed from NodeJS.Timeout to number
    }),

    getters: {
        averageScore: (state) => {
            if (state.scoreHistory.length === 0) return 0
            const sum = state.scoreHistory.reduce((a, b) => a + b, 0)
            return Math.round(sum / state.scoreHistory.length)
        }
    },

    actions: {
        init() {
            // Load high score from localStorage
            if (typeof window !== 'undefined') {
                const saved = localStorage.getItem('gameHighScore')
                if (saved) this.highScore = parseInt(saved)
            }
        },

        setDifficulty(level: Difficulty) {
            this.difficulty = level
        },

        startGame() {
            this.score = 0
            this.status = 'running'

            // Set time based on difficulty
            const times = { easy: 30, normal: 20, hard: 10 }
            this.timeLeft = times[this.difficulty]

            this.timer = window.setInterval(() => {  // Use window.setInterval
                this.timeLeft--
                if (this.timeLeft <= 0) {
                    this.endGame()
                }
            }, 1000)
        },

        increment() {
            if (this.status !== 'running') return
            this.score++
        },

        endGame() {
            if (this.timer) {
                clearInterval(this.timer)
                this.timer = null
            }

            this.status = 'finished'
            this.gamesPlayed++
            this.scoreHistory.push(this.score)

            if (this.score > this.highScore) {
                this.highScore = this.score
                if (typeof window !== 'undefined') {
                    localStorage.setItem('gameHighScore', this.highScore.toString())
                }
            }

            // Keep only last 5 scores
            if (this.scoreHistory.length > 5) {
                this.scoreHistory = this.scoreHistory.slice(-5)
            }
        },

        reset() {
            if (this.timer) {
                clearInterval(this.timer)
                this.timer = null
            }
            this.score = 0
            this.timeLeft = 0
            this.status = 'idle'
        }
    }
})