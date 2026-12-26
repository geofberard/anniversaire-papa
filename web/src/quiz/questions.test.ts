import { describe, expect, it } from 'vitest'
import { isAcceptedAnswer } from './answers'
import { questions } from './questions'

describe('questions configuration', () => {
  it('should contain usable questions with unique identifiers', () => {
    expect(questions.length).toBeGreaterThan(0)
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)

    for (const question of questions) {
      expect(question.id.trim()).not.toBe('')
      expect(question.text.trim() || question.images.length > 0).toBeTruthy()
      expect(question.answers.length).toBeGreaterThan(0)
      expect(question.answers.every((answer) => answer.trim().length > 0)).toBe(true)
      expect(question.images.every((image) => image.length > 0 && !image.startsWith('/'))).toBe(true)
      expect(!question.presentation || ['filmstrip', 'contain'].includes(question.presentation)).toBe(true)
    }
  })

  it('starts with the nine central sudoku cells', () => {
    expect(questions[0]).toMatchObject({
      id: 'sudoku-neuf-centres',
      images: ['images/sudoku-neuf-centres.svg'],
      presentation: 'contain',
    })
    expect(questions[0].answers).toHaveLength(1)
    expect(questions[0].answers[0]).toMatch(/^[1-9]{9}$/)
  })

  it('should accept the dialogue clue or the film title for the silent sequence', () => {
    const filmQuestion = questions.find((question) => question.id === 'souvenir-film-pere-fils')

    expect(filmQuestion?.text).toBe('')
    expect(filmQuestion?.images).toHaveLength(2)
    expect(isAcceptedAnswer('Parole', filmQuestion!.answers)).toBe(true)
    expect(isAcceptedAnswer('L’arme fatale 3', filmQuestion!.answers)).toBe(true)
  })

  it('should place the hospital image before the film sequence and accept its line', () => {
    const hospitalIndex = questions.findIndex((question) => question.id === 'souvenir-scene-hopital')
    const hospitalQuestion = questions[hospitalIndex]

    expect(hospitalIndex).toBe(2)
    expect(questions.slice(hospitalIndex + 1, hospitalIndex + 5).map((question) => question.id)).toEqual([
      'souvenir-mont-saint-michel',
      'souvenir-honfleur',
      'souvenir-lampe-camping',
      'souvenir-septieme-compagnie',
    ])
    expect(hospitalQuestion.text).toBe('')
    expect(hospitalQuestion.images).toEqual(['images/scene-hopital.png'])
    expect(isAcceptedAnswer('Qu est ce qu il dit', hospitalQuestion.answers)).toBe(true)
  })

  it('should recognize the two Normandy places from their photos', () => {
    const mont = questions.find((question) => question.id === 'souvenir-mont-saint-michel')!
    const honfleur = questions.find((question) => question.id === 'souvenir-honfleur')!

    expect(mont.images).toEqual(['images/mont-saint-michel.jpg'])
    expect(honfleur.images).toEqual(['images/honfleur.jpg'])
    expect(mont.presentation).toBe('contain')
    expect(honfleur.presentation).toBe('contain')
    expect(isAcceptedAnswer('Mont Saint Michel', mont.answers)).toBe(true)
    expect(isAcceptedAnswer('Honfleur', honfleur.answers)).toBe(true)
  })

  it('should show the camping memory and accept its answer', () => {
    const camping = questions.find((question) => question.id === 'souvenir-lampe-camping')!

    expect(camping.text).toBe("Qu'est-ce que ça t'évoque ?")
    expect(camping.images).toEqual(['images/lampe-camping-lasso.jpg'])
    expect(camping.presentation).toBe('contain')
    expect(isAcceptedAnswer('Mc Gyver de la caravane', camping.answers)).toBe(true)
  })

  it('should accept both lines for the additional image', () => {
    const sceneQuestion = questions.find((question) => question.id === 'souvenir-septieme-compagnie')

    expect(sceneQuestion?.text).toBe('')
    expect(sceneQuestion?.images).toEqual(['images/scene-septieme-compagnie.png'])
    expect(isAcceptedAnswer('Écartez-vous, on va manœuvrer', sceneQuestion!.answers)).toBe(true)
    expect(isAcceptedAnswer("C'est dû à l'ail ?", sceneQuestion!.answers)).toBe(true)
    expect(questions.at(-2)?.id).toBe('souvenir-film-pere-fils')
  })

  it('should show the restored film still without text and accept both quotations', () => {
    const scene = questions.find((question) => question.id === 'souvenir-touche-pas')!
    const previousIndex = questions.findIndex((question) => question.id === 'souvenir-septieme-compagnie')

    expect(questions[previousIndex + 1].id).toBe(scene.id)
    expect(scene.text).toBe('')
    expect(scene.images).toEqual(['images/scene-touche-pas.jpg'])
    expect(scene.presentation).toBe('contain')
    expect(isAcceptedAnswer('touche pas a ça petit con', scene.answers)).toBe(true)
    expect(isAcceptedAnswer("ça, c'était touche pas a ça petit con", scene.answers)).toBe(true)
  })

  it('should accept common fish and chips spellings', () => {
    const fish = questions.find((question) => question.id === 'souvenir-fish-and-chips')!

    expect(fish.text).toBe('')
    expect(fish.images).toEqual(['images/fish-and-chips.jpg'])
    for (const answer of ['fish and chips', 'fish & chips', 'fish n chips', "fish 'n' chips"]) {
      expect(isAcceptedAnswer(answer, fish.answers)).toBe(true)
    }
  })

  it('should accept all three names for the maker of the printed objects', () => {
    const creation = questions.find((question) => question.id === 'souvenir-creations-impression-3d')!

    expect(creation.text).toBe('Qui a fabriqué ça ?')
    expect(creation.images).toEqual(['images/creations-impression-3d.jpg'])
    expect(creation.presentation).toBe('contain')
    for (const answer of ['moi', 'papa', 'jp']) {
      expect(isAcceptedAnswer(answer, creation.answers)).toBe(true)
    }
    expect(questions.at(-2)?.id).toBe(creation.id)
  })

  it('should recognize Times Square after the Paris clue', () => {
    const timesSquare = questions.find((question) => question.id === 'souvenir-times-square')!

    expect(questions.at(-1)?.id).toBe(timesSquare.id)
    expect(questions.at(-2)?.id).toBe('souvenir-veille-depart')
    expect(timesSquare.text).toBe("Comment s'appelle cet endroit ?")
    expect(timesSquare.images).toEqual(['images/times-square.jpg'])
    for (const answer of ['Times Square', 'Time Square', 'Times Square à New York']) {
      expect(isAcceptedAnswer(answer, timesSquare.answers)).toBe(true)
    }
  })

  it('should recognize the family boat photo as Dubai', () => {
    const dubai = questions.find((question) => question.id === 'souvenir-dubai-bateau')!
    const parisIndex = questions.findIndex((question) => question.id === 'souvenir-veille-depart')

    expect(questions[parisIndex - 1].id).toBe(dubai.id)
    expect(dubai.text).toBe("Mais c'était où ça ? ✈️")
    expect(dubai.images).toEqual(['images/souvenir-dubai-bateau.jpg'])
    expect(dubai.presentation).toBe('contain')
    expect(isAcceptedAnswer('Dubai', dubai.answers)).toBe(true)
    expect(isAcceptedAnswer('Dubaï', dubai.answers)).toBe(true)
  })

  it('should recognize Rome without placing it next to Dubai', () => {
    const romeIndex = questions.findIndex((question) => question.id === 'souvenir-rome-chateau-saint-ange')
    const dubaiIndex = questions.findIndex((question) => question.id === 'souvenir-dubai-bateau')
    const rome = questions[romeIndex]

    expect(romeIndex).toBeGreaterThanOrEqual(0)
    expect(questions[romeIndex - 1].id).toBe('souvenir-mont-saint-michel')
    expect(Math.abs(romeIndex - dubaiIndex)).toBeGreaterThan(1)
    expect(rome.text).toBe("Mais c'était où ça ? ✈️")
    expect(rome.images).toEqual(['images/souvenir-rome-chateau-saint-ange.jpg'])
    expect(rome.presentation).toBe('contain')
    expect(isAcceptedAnswer('Rome', rome.answers)).toBe(true)
  })

  it('should accept New York or Central Park away from the other place photos', () => {
    const newYorkIndex = questions.findIndex((question) => question.id === 'souvenir-new-york-famille')
    const newYork = questions[newYorkIndex]

    expect(questions[newYorkIndex - 1].id).toBe('souvenir-touche-pas')
    expect(questions[newYorkIndex + 1].id).toBe('souvenir-escrime')
    expect(newYork.text).toBe("Mais c'était où ça ? ✈️")
    expect(newYork.images).toEqual(['images/souvenir-new-york-famille.jpg'])
    expect(newYork.presentation).toBe('contain')
    for (const answer of ['NewYork', 'New York', 'Central Park']) {
      expect(isAcceptedAnswer(answer, newYork.answers)).toBe(true)
    }
  })

  it('should accept the four wire and button formulations', () => {
    const wireQuestion = questions.find((question) => question.id === 'souvenir-fils-boutons')

    expect(wireQuestion?.images).toEqual(['images/scene-fils-boutons.png'])
    expect(wireQuestion?.presentation).toBe('contain')
    for (const answer of wireQuestion!.answers) {
      expect(isAcceptedAnswer(answer, wireQuestion!.answers)).toBe(true)
    }
    expect(questions.at(-2)?.id).toBe('souvenir-film-pere-fils')
  })

  it('should accept priorité for the fencing image without showing the answer in the question', () => {
    const fencingQuestion = questions.find((question) => question.id === 'souvenir-escrime-priorite')

    expect(fencingQuestion?.text).toBe('')
    expect(fencingQuestion?.images).toEqual(['images/escrime.jpg'])
    expect(isAcceptedAnswer('Priorite', fencingQuestion!.answers)).toBe(true)
    expect(questions.at(-2)?.id).toBe('souvenir-film-pere-fils')
  })
})
