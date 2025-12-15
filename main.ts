input.onGesture(Gesture.LogoUp, function () {
    images.arrowImage(ArrowNames.North).showImage(0)
    basic.clearScreen()
    basic.pause(500)
})
input.onGesture(Gesture.TiltLeft, function () {
    images.arrowImage(ArrowNames.East).showImage(0)
    basic.clearScreen()
    basic.pause(500)
})
input.onGesture(Gesture.TiltRight, function () {
    images.arrowImage(ArrowNames.West).showImage(0)
    basic.clearScreen()
    basic.pause(500)
})
input.onGesture(Gesture.LogoDown, function () {
    images.arrowImage(ArrowNames.South).showImage(0)
    basic.clearScreen()
    basic.pause(500)
})
basic.clearScreen()
basic.forever(function () {
	
})
