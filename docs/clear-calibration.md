# AS5600 clear calibration

Forget every calibration point. **corrected angle** is then the same as **angle**.

```sig
AS5600.clearCalibration()
```

## Example

This example clears the calibration; the number of points is then 0.

```blocks
AS5600.clearCalibration()
serial.writeValue("points", AS5600.calibrationPoints())
```

## See also

[add calibration point](./add-calibration-point), [corrected angle](./corrected-angle)

```package
AS5600=github:1010technologies/pxt-AS5600
```
