// @desc see:https://leetcode.com/problems/zero-array-transformation-iv/description/

impl Solution {
    pub fn min_zero_array(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;

        for i in 0..n {
            let target = nums[i] as usize;
            if target == 0 {
                continue;
            }
            let w_len = target / 64 + 1;
            let mut bs = vec![0u64; w_len];
            bs[0] = 1;
            let target_word = target / 64;
            let target_bit = 1u64 << (target % 64);

            let mut found = -1i32;
            for (k, q) in queries.iter().enumerate() {
                if q[0] as usize <= i && i <= q[1] as usize {
                    let val = q[2] as usize;
                    let sw = val / 64;
                    let sb = val % 64;
                    if sw < w_len {
                        for idx in (sw..w_len).rev() {
                            let mut v = bs[idx - sw] << sb;
                            if sb > 0 && idx > sw {
                                v |= bs[idx - sw - 1] >> (64 - sb);
                            }
                            bs[idx] |= v;
                        }
                    }
                    if (bs[target_word] & target_bit) != 0 {
                        found = (k + 1) as i32;
                        break;
                    }
                }
            }
            if found == -1 {
                return -1;
            }
            ans = ans.max(found);
        }

        ans
    }
}
