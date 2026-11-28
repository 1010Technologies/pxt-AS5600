// AS5600 tests
AS5600.setDirection(AS5600Direction.Clockwise)
AS5600.setZero()
AS5600.trackTurns()
AS5600.clearCalibration()
AS5600.addCalibrationPoint(0)
basic.forever(function () {
    serial.writeValue("raw", AS5600.rawAngle())
    serial.writeValue("angle", AS5600.angle())
    serial.writeValue("total", AS5600.totalAngle())
    serial.writeValue("turns", AS5600.turns())
    serial.writeValue("corrected", AS5600.correctedAngle())
    serial.writeValue("gain", AS5600.gain())
    serial.writeValue("strength", AS5600.magnitude())
    serial.writeValue("points", AS5600.calibrationPoints())
    if (AS5600.magnetIs(AS5600Magnet.TooWeak) || !(AS5600.magnetDetected())) {
        basic.showIcon(IconNames.No)
    }
    AS5600.resetTurns()
    basic.pause(200)
})
