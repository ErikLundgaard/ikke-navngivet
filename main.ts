let a = 0
function hun () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . # . . .
        # # # # .
        . # . # .
        `)
    basic.showLeds(`
        . . . . .
        . # . . .
        # # # # .
        . # # # .
        . # . # .
        `)
    basic.showLeds(`
        . # . . .
        # # # # .
        . # # # .
        . # . # .
        . . . . .
        `)
}
input.onButtonPressed(Button.A, function () {
    a = 1
})
input.onButtonPressed(Button.B, function () {
    a = 1
})
function smil () {
	
}
basic.forever(function () {
    if (a == 1) {
        smil()
    } else {
        hun()
    }
})
