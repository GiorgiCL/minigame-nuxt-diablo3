<script setup lang="ts">
import { onMounted } from 'vue'
import { useGameStore } from '~/stores/game'

const game = useGameStore()

onMounted(() => {
  game.init()
})
</script>

<template>
  <div class="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
    <div class="w-full max-w-md bg-neutral-800 border border-neutral-700 rounded-xl p-6 space-y-6 text-center">
      <h1 class="text-4xl font-bold">🎮 {{ $t('game.title') }}</h1>

      <div class="space-y-1 text-lg">
        <p>{{ $t('game.timeLeft') }}: <span class="font-semibold">{{ game.timeLeft }}</span>s</p>
        <p>{{ $t('game.score') }}: <span class="font-semibold">{{ game.score }}</span></p>
        <p class="text-neutral-400">
          {{ $t('game.highScore') }}: <span class="font-semibold">{{ game.highScore }}</span>
        </p>
      </div>

      <div v-if="game.status === 'idle'" class="flex justify-center gap-2">
        <button
            class="px-3 py-1 rounded bg-green-600 hover:bg-green-700"
            :class="{ 'ring-2 ring-white': game.difficulty === 'easy' }"
            @click="game.setDifficulty('easy')"
        >{{ $t('game.easy') }}</button>

        <button
            class="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-600 text-black"
            :class="{ 'ring-2 ring-white': game.difficulty === 'normal' }"
            @click="game.setDifficulty('normal')"
        >{{ $t('game.normal') }}</button>

        <button
            class="px-3 py-1 rounded bg-red-600 hover:bg-red-700"
            :class="{ 'ring-2 ring-white': game.difficulty === 'hard' }"
            @click="game.setDifficulty('hard')"
        >{{ $t('game.hard') }}</button>
      </div>

      <div class="flex justify-center gap-3">
        <button
            v-if="game.status === 'idle'"
            class="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold"
            @click="game.startGame()"
        >
          {{ $t('game.start') }}
        </button>

        <button
            v-if="game.status === 'running'"
            class="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-lg font-semibold"
            @click="game.increment()"
        >
          {{ $t('game.clickMe') }}
        </button>

        <button
            v-if="game.status === 'finished'"
            class="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
            @click="game.reset()"
        >
          {{ $t('game.playAgain') }}
        </button>
      </div>

      <div class="pt-4 border-t border-neutral-700 text-sm text-neutral-300 space-y-1">
        <p>{{ $t('game.gamesPlayed') }}: {{ game.gamesPlayed }}</p>
        <p>{{ $t('game.averageScore') }}: {{ game.averageScore }}</p>

        <div v-if="game.scoreHistory.length" class="pt-2">
          <p class="font-semibold mb-1">{{ $t('game.lastScores') }}:</p>
          <ul class="space-y-1">
            <li v-for="(s, i) in game.scoreHistory" :key="i">{{ s }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>