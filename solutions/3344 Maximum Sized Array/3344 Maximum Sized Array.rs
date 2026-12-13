// @desc see:https://leetcode.com/problems/maximum-sized-array/description/

impl Solution {
    pub fn max_sized_array(s: i64) -> i32 {
        const MX: usize = 1330;
        let mut f = vec![0i64; MX];
        for i in 1..MX {
            let mut acc = f[i - 1] + i as i64;
            for j in 0..i {
                acc += 2 * ((i | j) as i64);
            }
            f[i] = acc;
        }

        let mut l = 1usize;
        let mut r = MX;
        while l < r {
            let m = (l + r + 1) >> 1;
            let mm = m as i64;
            if f[m - 1] * (mm - 1) * mm / 2 <= s {
                l = m;
            } else {
                r = m - 1;
            }
        }
        l as i32
    }
}
