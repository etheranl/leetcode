// @desc see:https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/

impl Solution {
    pub fn min_sensors(n: i32, m: i32, k: i32) -> i32 {
        let n = n.cast_unsigned();
        let m = m.cast_unsigned();
        let k = k.cast_unsigned();
        let size = 2 * k + 1;

        (n.div_ceil(size) * m.div_ceil(size)).cast_signed()
    }
}
