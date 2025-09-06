input.onButtonPressed(Button.A, function () {
    MQTT.connect()
})
input.onButtonPressed(Button.B, function () {
    MQTT.b2MQTT("Hi")
})
MQTT.onEsp32DataReceived(function (data) {
    basic.showString("" + (data))
})
MQTT.initializeUART(SerialPin.P1, SerialPin.P2)
MQTT.setConnectionInfo("microbit-control", "InwO", "11222222")
MQTT.connect()
