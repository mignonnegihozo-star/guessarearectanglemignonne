let length = game.askForNumber("Enter length")
let width = game.askForNumber("Enter width")
let correct_area = length * width
let user_guess = game.askForNumber("What is the Area?")
if (user_guess == correct_area) {
    game.splash("Correct!")
} else {
    game.splash("Wrong! the answer was : $" + correct_area)
}
