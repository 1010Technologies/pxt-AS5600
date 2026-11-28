# AS5600 add calibration point

Record that the sensor's present angle belongs to a known true angle -- for example the angle a stepper motor was moved to, or a mark on a protractor. Add points around the turn; the more points, the more exact the corrected angle. Points can be added in any order.

```sig
AS5600.addCalibrationPoint(90)
```

## Parameters

* **trueAngle**: the real angle in degrees at this position, such as 90

## Example

Turn the shaft to 0, 45, 90 ... degrees on a protractor and press button A at each one.

```blocks
AS5600.setZero()
AS5600.clearCalibration()
input.onButtonPressed(Button.A, function () {
    AS5600.addCalibrationPoint(AS5600.calibrationPoints() * 45)
    basic.showNumber(AS5600.calibrationPoints())
})
```

## See also

[corrected angle](./corrected-angle), [calibration points](./calibration-points), [clear calibration](./clear-calibration)

```package
AS5600=github:1010technologies/pxt-AS5600
```
