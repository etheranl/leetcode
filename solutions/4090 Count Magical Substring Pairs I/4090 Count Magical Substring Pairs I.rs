// @desc see:https://leetcode.com/problems/count-magical-substring-pairs-i/description/

impl Solution {
    pub fn count_magical_pairs(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len();
        let mut ans = 0i32;

        for j in 0..n.saturating_sub(1) {
            let mut seen1 = [false; 256];
            let mut d1 = 0usize;
            let mut cnt = [0i32; 257];
            for i in (0..=j).rev() {
                let c = b[i] as usize;
                if !seen1[c] {
                    seen1[c] = true;
                    d1 += 1;
                }
                cnt[d1] += 1;
            }

            let mut seen2 = [false; 256];
            let mut d2 = 0usize;
            for k in (j + 1)..n {
                let c = b[k] as usize;
                if !seen2[c] {
                    seen2[c] = true;
                    d2 += 1;
                }
                ans += cnt[d2];
            }
        }

        ans
    }
}
