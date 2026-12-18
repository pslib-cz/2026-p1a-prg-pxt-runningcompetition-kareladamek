radio.setFrequencyBand(0); //0-83
radio.setTransmitPower(4); //0-7 dBm

radio.setGroup(0); //0-255

type States = "ready" | "running" | "finish";
let state: States = "ready";
let start: number
let actualLight: number = 0;
let referenceLight: number = 0;
let thresholdLight: number = 35;

for (let i: number = 1; i < 6; i += 1) {
    referenceLight += input.lightLevel()
}
referenceLight /= 5;

input.onButtonPressed(Button.A, function () {
    let numberOne = 4
    while (numberOne > 1) {
        numberOne = numberOne - 1
        basic.showNumber(numberOne)
        basic.pause(125)
    }
    basic.clearScreen()
    basic.showString("Go")
    state = "ready"
    radio.sendValue(state = "ready", 1)
})
function stateReady(): void {
    if (state === "ready"){
    basic.forever(function() {
        actualLight = input.lightLevel()
        if (referenceLight < actualLight + thresholdLight) {
            //console.logValue("pressed", 0)
        } else {
            state = "running"
            radio.sendValue(state = "finish", 1)
            stateRunning()
        }
    })}
}
function stateRunning(): void {
    if (state === "running"){
    basic.showString("Running")
    radio.sendValue(state = "running", 1)
    radio.onReceivedValue(function (name: string, value: number) {
        if (state === "running", 1) {
            start = control.millis()
            
            basic.forever(function() {
                actualLight = input.lightLevel()
                if (referenceLight < actualLight + thresholdLight) {
                    //console.logValue("pressed", 0)
                } else {
                    state = "finish"
                    radio.sendValue(state = "finish", 1)
                    radio.sendValue(state = "finish", 1)
                    stateFinish()
                }
            })
        }
    })
function stateFinish(): void {
    if (state === "finish"){
    let duration = control.millis() - start
    radio.sendValue("duration", duration)
    radio.onReceivedValue(function (name: string, value: number) {
        if ("duration", duration) {
        basic.showNumber(duration)
        }
    })
    }
}

//start = control.millis()
//todo


//input.onButtonPressed(Button.A, function () {
   // radio.sendValue("nahoda", randint(1, 9))
    //radio.onReceivedValue(function (name: string, value: number) {
        //if (name === "nahoda") {

            //radio.sendValue("return", value)
            //basic.showNumber(value, 0)

        //}
    //})
//})

//todo

radio.setFrequencyBand(16)
radio.setTransmitPower(4) //0-7 dBm decibelmilliwatt

radio.setGroup(16); //0-255

//input.onButtonPressed(Button.A, function () {
    //radio.sendValue("nahoda", randint(1, 9))
    //radio.onReceivedValue(function (name: string, value: number) {
        //if (name === "nahoda") {

            //radio.sendValue("return", value)
            //basic.showNumber(value, 0)

        //}
    //})
//})
}}