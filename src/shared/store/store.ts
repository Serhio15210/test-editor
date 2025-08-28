import { defineStore } from 'pinia'
import { ref } from 'vue'
import { Card } from '@/shared/types'

export const useCardsStore = defineStore('cardsStore', () => {
  const cardsList = ref<Card[]>([])
  const toolbarCards = ref<Card[]>([
    { title: 'headline', img: '/headline.svg', id: '1' },
    { title: 'paragraph', img: '/paragraph.svg', id: '2' },
    { title: 'button', img: '/image.svg', id: '3' },
    { title: 'image', img: '/image.svg', id: '4' },
  ])
  const addToArea = (card: Card) => {
    cardsList.value.push(card)
    toolbarCards.value = toolbarCards.value.filter((item) => item.id !== card.id)
  }
  const moveUp = (index: number) => {
    if (index > 0) {
      const temp = cardsList.value[index]
      cardsList.value[index] = cardsList.value[index - 1]
      cardsList.value[index - 1] = temp
    }
  }
  const moveDown = (index: number) => {
    if (index < cardsList.value.length - 1) {
      const temp = cardsList.value[index]
      cardsList.value[index] = cardsList.value[index + 1]
      cardsList.value[index + 1] = temp
    }
  }
  const clone = (card: Card, index: number) => {
    const newCard: Card = {
      ...card,
      id: crypto.randomUUID(),
    }
    cardsList.value.splice(index + 1, 0, newCard)
  }
  const deleteCard = (card: Card) => {
    cardsList.value = cardsList.value.filter((item: Card) => item.id !== card.id)
    const array = [...toolbarCards.value].filter((item: Card) => item.id !== card.id)
    if (!cardsList.value.find((item) => item.title === card.title)) {
      array.push({ ...card, content: '' })
      toolbarCards.value = array
    }
  }
  const editCard = (id: string, value: string) => {
    const card = cardsList.value.find((item) => item.id === id)
    if (card) card.content = value
  }
  return { cardsList, toolbarCards, addToArea, moveUp, moveDown, clone, deleteCard, editCard }
})
