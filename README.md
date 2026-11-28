# AS5600 magnetic angle sensor

MakeCode extension for the **AS5600** 12-bit magnetic angle sensor (I2C address 0x36). It reads the angle of a diametric magnet held over the chip: 0 to 360 degrees, 4096 steps per turn. It also counts whole turns, checks the magnet, and can correct the angle with your own calibration points.

## The part

The AS5600 is made by ams OSRAM and sold on small breakout boards, for example:

* Adafruit AS5600 Magnetic Angle Sensor (STEMMA QT): https://learn.adafruit.com/adafruit-as5600-magnetic-angle-sensor
* Seeed Grove 12-bit Magnetic Rotary Position Sensor (AS5600): https://wiki.seeedstudio.com/Grove-12-bit-Magnetic-Rotary-Position-Sensor-AS5600/

It works with the BBC micro:bit on its own or on a MakerBit+R (https://makerbit.com).

## Wiring

The AS5600 uses I2C. On the **MakerBit+R**, plug it into the **I2C Grove socket** (SDA/SCL = P20/P19). On a plain micro:bit, connect SDA to P20, SCL to P19, VCC to 3.3 V and GND to GND. Place the magnet 0.5 to 3 mm above the chip, centered.

## Angle

```blocks
AS5600.setZero()
basic.forever(function () {
    basic.showNumber(Math.round(AS5600.angle()))
})
```

* **AS5600 angle (degrees)**: 0 up to 360, measured from the zero point.
* **AS5600 raw angle (0-4095)**: the chip's own reading, before the zero point and direction.
* **AS5600 set zero here**: the magnet's present position becomes 0 degrees (kept while the program runs; nothing is written to the chip).
* **AS5600 angle increases clockwise / counterclockwise**: which way of turning makes the angle go up.

## Turns

```blocks
AS5600.setZero()
AS5600.trackTurns()
basic.forever(function () {
    serial.writeValue("total", AS5600.totalAngle())
    serial.writeValue("turns", AS5600.turns())
    basic.pause(100)
})
```

* **AS5600 count turns in the background**: also reads the sensor 100 times a second whenever the program pauses, so turns are not missed when the total angle is read rarely. Without it, read the total angle at least twice per half turn. (*Total angle* and *turns* always read the sensor themselves when used.)
* **AS5600 total angle (degrees)**: 360 after one turn, 720 after two, below 0 when turned back past the zero point.
* **AS5600 turns**: whole turns from the zero point.
* **AS5600 reset turns**: start counting again from 0.

## Magnet

* **AS5600 magnet detected**: true when the chip sees a magnet.
* **AS5600 magnet is detected / missing / too weak / too strong**: too weak means the magnet is too far away, too strong means it is too close.
* **AS5600 magnet gain** and **AS5600 magnet strength** (under *more*): the chip's automatic gain (about the middle is best) and the field strength.

## Calibration

An AS5600 that is not perfectly centered under its magnet reads a few degrees off in parts of the turn. Turn the shaft to known angles (for example with a stepper motor), record a point at each one, then read the corrected angle. Between points the angle is found by straight-line interpolation, going round past 360.

```blocks
AS5600.setZero()
AS5600.clearCalibration()
input.onButtonPressed(Button.A, function () {
    AS5600.addCalibrationPoint(AS5600.calibrationPoints() * 45)
})
basic.forever(function () {
    serial.writeValue("corrected", AS5600.correctedAngle())
    basic.pause(200)
})
```

* **AS5600 add calibration point: true angle is (n)**: the sensor's present reading belongs to the true angle n.
* **AS5600 corrected angle (degrees)**: the angle corrected with the points (the same as *angle* with fewer than 2 points).
* **AS5600 clear calibration** and **AS5600 calibration points** (the number recorded).

## Names used

The extension declares the global enums `AS5600Magnet` and `AS5600Direction` and the namespace `AS5600`; a program should not use those names for its own variables.

## Zero point and taring

**AS5600 set zero here** is the way to "tare": after it, *angle* and *total angle* are already measured from that position, so a program never subtracts a start angle from them.

## Versions

* v1.0.2: a help page for every block (right-click a block, then Help), an icon, and a documented test file. The blocks work as in v1.0.1.
* v1.0.1: *total angle* and *turns* read the sensor every time they are used, also with background counting on (in v1.0.0 a program that never paused, such as one stepping a motor with *wait microseconds*, read the same total angle each time).
* v1.0.0: first release.

## License

MIT

## Supported targets

* for PXT/microbit

## Use as Extension

This repository can be added as an **extension** in MakeCode.

* open [https://makecode.microbit.org/](https://makecode.microbit.org/)
* click on **New Project**
* click on **Extensions** under the gearwheel menu
* search for the URL of this repository and import
