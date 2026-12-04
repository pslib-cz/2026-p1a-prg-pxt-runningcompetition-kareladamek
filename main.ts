radio.setFrequencyBand(0); //0-83
radio.setTransmitPower(4); //0-7 dBm

radio.setGroup(0); //0-255

type States = "ready" | "running" | "finish";
let state: States = "ready";

//todo

radio.setFrequencyBand(16)
radio.setTransmitPower(4) //0-7 dBm decibelmilliwatt

radio.setGroup(16); //0-255

input.onButtonPressed(Button.A, function () {
    radio.sendValue("nahoda", randint(1, 9))
    radio.onReceivedValue(function (name: string, value: number) {
        if (name === "nahoda") {

            radio.sendValue("return", value)
            basic.showNumber(value, 0)

        }
    })
})