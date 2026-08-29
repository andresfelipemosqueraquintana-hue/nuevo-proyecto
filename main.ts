basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(14)
    } else if (input.buttonIsPressed(Button.AB)) {
        basic.showString("hola mundo")
    } else if (input.buttonIsPressed(Button.B)) {
        basic.showIcon(IconNames.Heart)
    } else {
        basic.clearScreen()
    }
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
})
