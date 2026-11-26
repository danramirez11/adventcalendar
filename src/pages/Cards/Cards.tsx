import { useEffect, useRef, useState } from "react"
import "./Cards.css"

const IMAGES = [
    {
        id: "thommy",
        label: "Thommy",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image1.jpg",
    },
    {
        id: "halloween",
        label: "Halloween",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image2.jpg",
    },
    {
        id: "kitty",
        label: "la Kitty",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image3.jpg",
    },
    {
        id: "coro",
        label: "Coro",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image4.jpg",
    },
    {
        id: "maki",
        label: "maki",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image5.jpg",
    },
    {
        id: "us",
        label: "us",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image6.jpg",
    },
    {
        id: "kuromis",
        label: "kuromis",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image7.jpg",
    },
    {
        id: "refajo",
        label: "refajo",
        url: "https://qrzkquxxvgufvicbhxpg.supabase.co/storage/v1/object/public/images/image8.jpg",
    },
] as const

type ImageId = (typeof IMAGES)[number]["id"]

type GameCard = {
    cardId: number
    imageId: ImageId
    imageUrl: string
    label: string
}

const createDeck = (): GameCard[] => {
    const cards = IMAGES.flatMap((image) => [image, image]).map((image, cardId) => ({
        cardId,
        imageId: image.id,
        imageUrl: image.url,
        label: image.label,
    }))

    for (let index = cards.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1))
        ;[cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]]
    }

    return cards
}

export const Cards = () => {
    const [cards, setCards] = useState<GameCard[]>(createDeck)
    const [selectedCardIds, setSelectedCardIds] = useState<number[]>([])
    const [matchedImageIds, setMatchedImageIds] = useState<Set<ImageId>>(() => new Set())
    const mismatchTimer = useRef<number | null>(null)

    useEffect(() => {
        return () => {
            if (mismatchTimer.current !== null) {
                window.clearTimeout(mismatchTimer.current)
            }
        }
    }, [])

    const restartGame = () => {
        if (mismatchTimer.current !== null) {
            window.clearTimeout(mismatchTimer.current)
            mismatchTimer.current = null
        }

        setCards(createDeck())
        setSelectedCardIds([])
        setMatchedImageIds(new Set())
    }

    const revealCard = (card: GameCard) => {
        if (
            selectedCardIds.length === 2 ||
            selectedCardIds.includes(card.cardId) ||
            matchedImageIds.has(card.imageId)
        ) {
            return
        }

        const nextSelectedCardIds = [...selectedCardIds, card.cardId]
        setSelectedCardIds(nextSelectedCardIds)

        if (nextSelectedCardIds.length < 2) {
            return
        }

        const firstCard = cards.find((candidate) => candidate.cardId === nextSelectedCardIds[0])

        if (firstCard?.imageId === card.imageId) {
            setMatchedImageIds((currentMatches) => new Set(currentMatches).add(card.imageId))
            setSelectedCardIds([])
            return
        }

        mismatchTimer.current = window.setTimeout(() => {
            setSelectedCardIds([])
            mismatchTimer.current = null
        }, 800)
    }

    const hasWon = matchedImageIds.size === IMAGES.length

    return (
        <main className="cards-page">
            <header className="cards-header">
                <h1>Encuentra</h1>
                <p>las parejas</p>
            </header>

            <section className="cards-game" aria-label="Picture matching game">
                <div className="cards-toolbar">
                    <p className="cards-message" aria-live="polite">
                        {hasWon ? "YEEPEE ganaste" : "adivinaaa"}
                    </p>
                    <button className="cards-restart" type="button" onClick={restartGame}>
                        Empezar otra vez
                    </button>
                </div>

                <div className="cards-grid">
                    {cards.map((card, index) => {
                        const isMatched = matchedImageIds.has(card.imageId)
                        const isRevealed = isMatched || selectedCardIds.includes(card.cardId)

                        return (
                            <button
                                className={`cards-card${isRevealed ? " cards-card--revealed" : ""}${isMatched ? " cards-card--matched" : ""}`}
                                key={card.cardId}
                                type="button"
                                onClick={() => revealCard(card)}
                                disabled={isMatched}
                                aria-label={
                                    isRevealed
                                        ? `Card ${index + 1}: ${card.label}${isMatched ? ", matched" : ""}`
                                        : `Reveal card ${index + 1}`
                                }
                                aria-pressed={isRevealed}
                            >
                                {isRevealed ? (
                                    <img src={card.imageUrl} alt={card.label} />
                                ) : (
                                    <span aria-hidden="true">?</span>
                                )}
                            </button>
                        )
                    })}
                </div>
            </section>
        </main>
    )
}