const playerName = "კახა";
const favoriteOpening ="სოციალური დაცვა";
let eloRating = 1400;
let gamesWon = 18;
let isGrandmaster = false;


// ახალი მნიშვნელობა

eloRating = 1450;
gamesWon = 19;


console.log(`მოჭადრაკე ${playerName} (საყვარელი დებიუტი: ${favoriteOpening}) - განახლებული რეიტინგი: ${eloRating}`);
console.log(`მოგებული პარტიები : ${gamesWon} | დიდოსტატის წოდება: ${isGrandmaster}`);

// typeof
console.log("playerName ტიპი:", typeof playerName)
console.log("eloRating ტიპი:", typeof eloRating)
console.log("isGrandmaster ტიპი:", typeof isGrandmaster)