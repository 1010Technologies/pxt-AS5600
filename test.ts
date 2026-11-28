/**
 * AS5600 extension tests.
 *
 * Every block is called, and each result is written to the serial console
 * as name:value, with the expected result in the comment above it. Nothing
 * here stops the program, so it also runs in the MakeCode simulator, which
 * has no AS5600: there every I2C read gives 0, so the angles read 0 and the
 * magnet reads "missing" (the expected simulator results are given too).
 *
 * How to run on hardware: an AS5600 board on the I2C pins (P19/P20; the I2C
 * Grove socket on a MakerBit+R) with a diametric magnet 0.5-3 mm above the
 * chip. Download, open the serial console, then turn the magnet by hand.
 * PASS when every line below shows its expected result; FAIL otherwise.
 */

// 1. Setup blocks run without errors (hardware and simulator).
AS5600.setDirection(AS5600Direction.Clockwise)
AS5600.setZero()
AS5600.trackTurns()

// 2. Magnet. Hardware: magnet: true, detected: true, missing: false (weak: true if
//    the magnet is too far, strong: true if too close). Simulator: magnet:
//    false, detected: false, missing: true, weak: false, strong: false.
serial.writeLine("magnet: " + AS5600.magnetDetected())
serial.writeLine("detected: " + AS5600.magnetIs(AS5600Magnet.Detected))
serial.writeLine("missing: " + AS5600.magnetIs(AS5600Magnet.Missing))
serial.writeLine("weak: " + AS5600.magnetIs(AS5600Magnet.TooWeak))
serial.writeLine("strong: " + AS5600.magnetIs(AS5600Magnet.TooStrong))
// Hardware: gain 0-255 (about the middle is best), strength 0-4095.
// Simulator: 0 and 0.
serial.writeValue("gain", AS5600.gain())
serial.writeValue("strength", AS5600.magnitude())

// 3. Zero point. Right after "set zero here" the angle is 0 (hardware and
//    simulator): expect angle0 = 0 (or a value just above 0, or just below
//    360, if the magnet moved by one step).
serial.writeValue("angle0", AS5600.angle())

// 4. Calibration with fewer than 2 points: corrected angle = angle.
//    Expect points = 0 after clear, then 1, and diff1 = 0.
AS5600.clearCalibration()
serial.writeValue("points", AS5600.calibrationPoints())
AS5600.addCalibrationPoint(0)
serial.writeValue("points", AS5600.calibrationPoints())
serial.writeValue("diff1", AS5600.correctedAngle() - AS5600.angle())

// 5. Readings while the magnet turns (hardware). Turn it clockwise by hand:
//    raw goes 0-4095 and wraps; angle goes 0-360 and wraps; total keeps
//    rising past 360 (720 after two turns); turns counts 1, 2, ...
//    Turn it back past the start: total goes below 0 and turns to -1.
//    Press A: "reset turns" -> total starts again near the present angle,
//    turns = 0. Press B: "set zero here" -> angle = 0 at this position.
//    Simulator: every value stays 0.
input.onButtonPressed(Button.A, function () {
    AS5600.resetTurns()
})
input.onButtonPressed(Button.B, function () {
    AS5600.setZero()
})
basic.forever(function () {
    serial.writeValue("raw", AS5600.rawAngle())
    serial.writeValue("angle", AS5600.angle())
    serial.writeValue("total", AS5600.totalAngle())
    serial.writeValue("turns", AS5600.turns())
    serial.writeValue("corrected", AS5600.correctedAngle())
    basic.pause(200)
})
