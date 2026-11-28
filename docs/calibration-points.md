# AS5600 calibration points

The number of calibration points recorded.

```sig
AS5600.calibrationPoints()
```

## Returns

* a whole number, 0 or more.

## Example

This example shows 1.

```blocks
AS5600.clearCalibration()
AS5600.addCalibrationPoint(0)
basic.showNumber(AS5600.calibrationPoints())
```

## See also

[add calibration point](./add-calibration-point), [clear calibration](./clear-calibration)

```package
AS5600=github:1010technologies/pxt-AS5600
```
