// @desc see:https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/

impl Solution {
    pub fn count_xor_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mx = k.max(1).max(*nums.iter().max().unwrap_or(&0)) as u32;
        let bit_len = (32 - mx.leading_zeros()) as usize;
        let max_nodes = 1 + (n + 1) * bit_len;

        let mut left = vec![0usize; max_nodes];
        let mut right = vec![0usize; max_nodes];
        let mut cnt = vec![0i64; max_nodes];
        let mut node_count = 1usize;

        let add = |num: i32,
                   left: &mut [usize],
                   right: &mut [usize],
                   cnt: &mut [i64],
                   node_count: &mut usize| {
            let mut curr = 0usize;
            for i in (0..bit_len).rev() {
                if ((num >> i) & 1) == 0 {
                    if left[curr] == 0 {
                        left[curr] = *node_count;
                        *node_count += 1;
                    }
                    curr = left[curr];
                } else {
                    if right[curr] == 0 {
                        right[curr] = *node_count;
                        *node_count += 1;
                    }
                    curr = right[curr];
                }
                cnt[curr] += 1;
            }
        };

        let query = |prefix: i32, left: &[usize], right: &[usize], cnt: &[i64]| -> i64 {
            let mut res = 0i64;
            let mut curr = 0usize;
            let mut reached_end = true;
            for i in (0..bit_len).rev() {
                let t = (k >> i) & 1;
                let x = (prefix >> i) & 1;
                if t == 0 {
                    let alt = if (x ^ 1) == 0 { left[curr] } else { right[curr] };
                    if alt != 0 {
                        res += cnt[alt];
                    }
                }
                curr = if (t ^ x) == 0 { left[curr] } else { right[curr] };
                if curr == 0 {
                    reached_end = false;
                    break;
                }
            }
            if reached_end {
                res += cnt[curr];
            }
            res
        };

        let mut result = 0i64;
        let mut prefix = 0i32;
        add(0, &mut left, &mut right, &mut cnt, &mut node_count);
        for x in nums {
            prefix ^= x;
            result += query(prefix, &left, &right, &cnt);
            add(prefix, &mut left, &mut right, &mut cnt, &mut node_count);
        }
        result
    }
}
