# AS5600 corrected angle

The angle in degrees (0 to less than 360) corrected with the calibration points. It is worked out between the two nearest points by straight-line interpolation, going round past 360 at the ends. With fewer than 2 points it is the same as **angle**.

An AS5600 that is not exactly centered under its magnet reads a few degrees off in parts of the turn; calibration corrects that.

```sig
AS5600.correctedAngle()
```

## Returns

* a number of degrees, 0 to less than 360.

## Example

This example sends the angle and the corrected angle side by side.

```blocks
basic.forever(function () {
    serial.writeValue("angle", AS5600.angle())
    serial.writeValue("corrected", AS5600.correctedAngle())
    basic.pause(200)
})
```

## See also

[add calibration point](./add-calibration-point), [angle](./angle)

```package
AS5600=github:1010technologies/pxt-AS5600
```
