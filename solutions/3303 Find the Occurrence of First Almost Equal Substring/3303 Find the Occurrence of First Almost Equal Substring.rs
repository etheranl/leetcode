// @desc see:https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/

impl Solution {
    pub fn min_starting_index(s: String, pattern: String) -> i32 {
        fn calc_z(s: &[u8]) -> Vec<usize> {
            let n = s.len();
            let mut z = vec![0usize; n];
            let mut box_l = 0usize;
            let mut box_r = 0usize;
            for i in 1..n {
                if i <= box_r {
                    z[i] = z[i - box_l].min(box_r - i + 1);
                }
                while i + z[i] < n && s[z[i]] == s[i + z[i]] {
                    box_l = i;
                    box_r = i + z[i];
                    z[i] += 1;
                }
            }
            z
        }

        let s_bytes = s.as_bytes();
        let p_bytes = pattern.as_bytes();
        let m = p_bytes.len();
        let n = s_bytes.len();

        let mut fwd = Vec::with_capacity(m + n);
        fwd.extend_from_slice(p_bytes);
        fwd.extend_from_slice(s_bytes);
        let pre_z = calc_z(&fwd);

        let mut bwd = Vec::with_capacity(m + n);
        bwd.extend(p_bytes.iter().rev().copied());
        bwd.extend(s_bytes.iter().rev().copied());
        let mut suf_z = calc_z(&bwd);
        suf_z.reverse();

        for i in m..=n {
            if pre_z[i] + suf_z[i - 1] >= m - 1 {
                return (i - m) as i32;
            }
        }
        -1
    }
}
