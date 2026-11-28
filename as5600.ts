/**
 * AS5600 magnetic angle sensor (12-bit, I2C address 0x36).
 * Reads the angle of a diametric magnet held over the chip: 0-360 degrees,
 * 4096 steps per turn. Plugs into any I2C socket (on the MakerBit+R: the
 * I2C Grove socket, SDA/SCL = P20/P19).
 *
 * MakerBit Studio / 1010 Technologies. MIT license.
 *
 * v1.0.2: a help page for every block (docs/), an icon, and a documented
 * test file, for MakeCode's extension approval. The blocks work as in v1.0.1.
 *
 * v1.0.1: "total angle" and "turns" read the sensor themselves every time
 * they are used, also when turns are counted in the background. In v1.0.0,
 * with background counting on, they came only from the background reader,
 * which runs only when the program pauses -- a program that stepped a motor
 * with "wait microseconds" (which does not pause) read the same total angle
 * over and over.
 */

enum AS5600Magnet {
    //% block="detected"
    Detected = 0,
    //% block="missing"
    Missing = 1,
    //% block="too weak"
    TooWeak = 2,
    //% block="too strong"
    TooStrong = 3
}

enum AS5600Direction {
    //% block="clockwise"
    Clockwise = 0,
    //% block="counterclockwise"
    Counterclockwise = 1
}

//% color=#5b6cc2 icon="" block="AS5600"
//% groups='["Angle", "Turns", "Magnet", "Calibration"]'
namespace AS5600 {
    const ADDRESS = 0x36
    const REG_STATUS = 0x0B
    const REG_RAW_ANGLE = 0x0C
    const REG_AGC = 0x1A
    const REG_MAGNITUDE = 0x1B

    let zeroRaw = 0
    let reversed = false

    // turn counting
    let lastRaw = -1
    let totalSteps = 0
    let tracking = false

    // calibration table: sensor angles and the true angles they belong to,
    // kept in order of sensor angle
    let calSensor: number[] = []
    let calTrue: number[] = []

    function read8(reg: number): number {
        pins.i2cWriteNumber(ADDRESS, reg, NumberFormat.UInt8BE, true)
        return pins.i2cReadNumber(ADDRESS, NumberFormat.UInt8BE, false)
    }

    function read16(reg: number): number {
        pins.i2cWriteNumber(ADDRESS, reg, NumberFormat.UInt8BE, true)
        return pins.i2cReadNumber(ADDRESS, NumberFormat.UInt16BE, false)
    }

    // the raw reading, turned the chosen way and measured from the zero point
    function steps(): number {
        let s = (read16(REG_RAW_ANGLE) & 0x0FFF) - zeroRaw
        if (reversed) s = -s
        return ((s % 4096) + 4096) % 4096
    }

    function updateTurns(): void {
        const s = steps()
        if (lastRaw < 0) { lastRaw = s; return }
        let d = s - lastRaw
        if (d > 2048) d -= 4096
        else if (d < -2048) d += 4096
        totalSteps += d
        lastRaw = s
    }

    /**
     * The raw reading from the chip, 0 to 4095 (4096 steps per turn), before
     * the zero point and direction are applied.
     */
    //% blockId=as5600_raw_angle block="AS5600 raw angle (0-4095)"
    //% help=github:AS5600/docs/raw-angle
    //% group="Angle" weight=100
    export function rawAngle(): number {
        return read16(REG_RAW_ANGLE) & 0x0FFF
    }

    /**
     * The angle of the magnet in degrees, from 0 up to (not including) 360,
     * measured from the zero point in the chosen direction.
     */
    //% blockId=as5600_angle block="AS5600 angle (degrees)"
    //% help=github:AS5600/docs/angle
    //% group="Angle" weight=95
    export function angle(): number {
        return steps() * 360 / 4096
    }

    /**
     * Make the magnet's present position the zero point (0 degrees).
     * Kept only while the program runs; nothing is written to the chip.
     */
    //% blockId=as5600_set_zero block="AS5600 set zero here"
    //% help=github:AS5600/docs/set-zero
    //% group="Angle" weight=90
    export function setZero(): void {
        zeroRaw = read16(REG_RAW_ANGLE) & 0x0FFF
        lastRaw = -1
        totalSteps = 0
    }

    /**
     * Choose which way of turning makes the angle go up (looking at the
     * chip side of the board). Clockwise is the chip's own direction.
     */
    //% blockId=as5600_set_direction block="AS5600 angle increases %direction"
    //% help=github:AS5600/docs/set-direction
    //% group="Angle" weight=85
    export function setDirection(direction: AS5600Direction): void {
        reversed = direction == AS5600Direction.Counterclockwise
        lastRaw = -1
    }

    /**
     * Count whole turns in the background as well (it reads the sensor 100
     * times a second whenever the program pauses), so no turn is missed
     * even when "total angle" is read rarely. Without it, "total angle" and
     * "turns" must be read at least twice per half turn. Either way they
     * read the sensor themselves each time they are used.
     */
    //% blockId=as5600_track_turns block="AS5600 count turns in the background"
    //% help=github:AS5600/docs/track-turns
    //% group="Turns" weight=80
    export function trackTurns(): void {
        if (tracking) return
        tracking = true
        control.inBackground(() => {
            while (true) {
                updateTurns()
                basic.pause(10)
            }
        })
    }

    /**
     * The angle in degrees counted over many turns: 360 after one full turn,
     * 720 after two, and below 0 when turned back past the zero point.
     */
    //% blockId=as5600_total_angle block="AS5600 total angle (degrees)"
    //% help=github:AS5600/docs/total-angle
    //% group="Turns" weight=75
    export function totalAngle(): number {
        updateTurns()   // v1.0.1: always (was only without background counting)
        return totalSteps * 360 / 4096
    }

    /**
     * The number of whole turns from the zero point (negative when turned
     * the other way).
     */
    //% blockId=as5600_turns block="AS5600 turns"
    //% help=github:AS5600/docs/turns
    //% group="Turns" weight=70
    export function turns(): number {
        updateTurns()   // v1.0.1: always
        return Math.floor(totalSteps / 4096)
    }

    /**
     * Start counting turns again from 0, keeping the zero point.
     */
    //% blockId=as5600_reset_turns block="AS5600 reset turns"
    //% help=github:AS5600/docs/reset-turns
    //% group="Turns" weight=65
    export function resetTurns(): void {
        lastRaw = -1
        totalSteps = 0
        updateTurns()
    }

    /**
     * True when the chip sees a magnet (even if it is too weak or too strong).
     */
    //% blockId=as5600_magnet_detected block="AS5600 magnet detected"
    //% help=github:AS5600/docs/magnet-detected
    //% group="Magnet" weight=60
    export function magnetDetected(): boolean {
        return (read8(REG_STATUS) & 0x20) != 0
    }

    /**
     * Whether the magnet is detected, missing, too weak (too far away) or
     * too strong (too close).
     */
    //% blockId=as5600_magnet_is block="AS5600 magnet is %state"
    //% help=github:AS5600/docs/magnet-is
    //% group="Magnet" weight=55
    export function magnetIs(state: AS5600Magnet): boolean {
        const s = read8(REG_STATUS)
        const md = (s & 0x20) != 0, ml = (s & 0x10) != 0, mh = (s & 0x08) != 0
        if (state == AS5600Magnet.Detected) return md && !ml && !mh
        if (state == AS5600Magnet.Missing) return !md
        if (state == AS5600Magnet.TooWeak) return ml
        return mh
    }

    /**
     * The chip's automatic gain (0-255; 0-128 at 3.3 V). Low means a strong
     * magnet, high a weak one -- about the middle is best.
     */
    //% blockId=as5600_gain block="AS5600 magnet gain"
    //% help=github:AS5600/docs/gain
    //% group="Magnet" weight=50 advanced=true
    export function gain(): number {
        return read8(REG_AGC)
    }

    /**
     * The strength of the magnetic field the chip measures (0-4095).
     */
    //% blockId=as5600_magnitude block="AS5600 magnet strength"
    //% help=github:AS5600/docs/magnitude
    //% group="Magnet" weight=45 advanced=true
    export function magnitude(): number {
        return read16(REG_MAGNITUDE) & 0x0FFF
    }

    /**
     * Forget every calibration point.
     */
    //% blockId=as5600_cal_clear block="AS5600 clear calibration"
    //% help=github:AS5600/docs/clear-calibration
    //% group="Calibration" weight=40
    export function clearCalibration(): void {
        calSensor = []
        calTrue = []
    }

    /**
     * Record that the sensor's angle is now trueAngle (for example the angle
     * a stepper motor was moved to). Add points around the turn; the more
     * points, the more exact the corrected angle.
     * @param trueAngle the real angle in degrees, eg: 90
     */
    //% blockId=as5600_cal_add block="AS5600 add calibration point: true angle is %trueAngle"
    //% help=github:AS5600/docs/add-calibration-point
    //% group="Calibration" weight=35
    export function addCalibrationPoint(trueAngle: number): void {
        const a = angle()
        let i = 0
        while (i < calSensor.length && calSensor[i] < a) i++
        calSensor.insertAt(i, a)
        calTrue.insertAt(i, trueAngle)
    }

    /**
     * The number of calibration points recorded.
     */
    //% blockId=as5600_cal_count block="AS5600 calibration points"
    //% help=github:AS5600/docs/calibration-points
    //% group="Calibration" weight=30 advanced=true
    export function calibrationPoints(): number {
        return calSensor.length
    }

    /**
     * The angle in degrees (0-360) corrected with the calibration points:
     * found between the two nearest points by straight-line interpolation.
     * With fewer than 2 points it is the same as "angle".
     */
    //% blockId=as5600_corrected_angle block="AS5600 corrected angle (degrees)"
    //% help=github:AS5600/docs/corrected-angle
    //% group="Calibration" weight=25
    export function correctedAngle(): number {
        const a = angle()
        const n = calSensor.length
        if (n < 2) return a
        // the two points around a, going round past 360 at the ends
        let hi = 0
        while (hi < n && calSensor[hi] <= a) hi++
        const lo = (hi + n - 1) % n
        hi = hi % n
        let s0 = calSensor[lo], s1 = calSensor[hi]
        let t0 = calTrue[lo], t1 = calTrue[hi]
        if (s1 <= s0) s1 += 360
        let x = a
        if (x < s0) x += 360
        if (t1 < t0) t1 += 360
        const t = s1 == s0 ? t0 : t0 + (x - s0) * (t1 - t0) / (s1 - s0)
        return ((t % 360) + 360) % 360
    }
}
