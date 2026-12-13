// @desc see:https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/

impl Solution {
    pub fn transform_str(s: String, strs: Vec<String>) -> Vec<bool> {
        let sb = s.as_bytes();
        let total0 = sb.iter().filter(|&&b| b == b'0').count();
        let mut ans = vec![false; strs.len()];

        'next: for (idx, t) in strs.iter().enumerate() {
            let tb = t.as_bytes();
            let mut cnt0 = tb.iter().filter(|&&b| b == b'0').count();
            let cnt_q = tb.iter().filter(|&&b| b == b'?').count();
            if total0 < cnt0 || total0 > cnt0 + cnt_q {
                continue;
            }

            let (mut cnt_s1, mut cnt_t1) = (0usize, 0usize);
            for (&x, &orig_y) in sb.iter().zip(tb.iter()) {
                let y = if orig_y == b'?' {
                    if cnt0 < total0 {
                        cnt0 += 1;
                        b'0'
                    } else {
                        b'1'
                    }
                } else {
                    orig_y
                };
                cnt_s1 += (x - b'0') as usize;
                cnt_t1 += (y - b'0') as usize;
                if cnt_s1 < cnt_t1 {
                    continue 'next;
                }
            }
            ans[idx] = true;
        }

        ans
    }
}
