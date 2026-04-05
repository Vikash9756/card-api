let cards = [
    { id: 1, suit: "Hearts", value: "A" },
    { id: 2, suit: "Spades", value: "K" }
];

// GET all cards
function getAllCards(req, res) {
    res.json(cards);
}

// GET by ID
function getCardById(req, res) {
    const card = cards.find(c => c.id == req.params.id);
    if (!card) return res.status(404).send("Card not found");
    res.json(card);
}

// ADD
function addCard(req, res) {
    const newCard = {
        id: cards.length + 1,
        suit: req.body.suit,
        value: req.body.value
    };
    cards.push(newCard);
    res.status(201).json(newCard);
}

// UPDATE
function updateCard(req, res) {
    const card = cards.find(c => c.id == req.params.id);
    if (!card) return res.status(404).send("Card not found");

    card.suit = req.body.suit;
    card.value = req.body.value;

    res.json(card);
}

// DELETE
function deleteCard(req, res) {
    cards = cards.filter(c => c.id != req.params.id);
    res.send("Deleted");
}

// ✅ EXPORT OBJECT (MOST SAFE WAY)
module.exports = {
    getAllCards,
    getCardById,
    addCard,
    updateCard,
    deleteCard
};