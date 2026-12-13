// @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/

impl Solution {
    pub fn popcount_depth(nums: Vec<i64>, queries: Vec<Vec<i64>>) -> Vec<i32> {
        let mut depth = [0usize; 65];
        for i in 2..=64 {
            depth[i] = depth[i.count_ones() as usize] + 1;
        }
        let get_depth = |x: i64| -> usize {
            if x == 1 {
                0
            } else {
                depth[x.count_ones() as usize] + 1
            }
        };

        const MAX_K: usize = 5;
        let n = nums.len();
        let mut bits = vec![vec![0i32; n + 1]; MAX_K + 1];

        let add = |bit: &mut [i32], idx: usize, delta: i32| {
            let mut i = idx + 1;
            while i <= n {
                bit[i] += delta;
                i += i & i.wrapping_neg();
            }
        };

        let prefix = |bit: &[i32], mut i: usize| -> i32 {
            let mut sum = 0;
            while i > 0 {
                sum += bit[i];
                i -= i & i.wrapping_neg();
            }
            sum
        };

        let mut depths = vec![0usize; n];
        for i in 0..n {
            let d = get_depth(nums[i]);
            depths[i] = d;
            if d <= MAX_K {
                add(&mut bits[d], i, 1);
            }
        }

        let mut ans = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let l = q[1] as usize;
                let r = q[2] as usize;
                let k = q[3] as usize;
                if k <= MAX_K {
                    ans.push(prefix(&bits[k], r + 1) - prefix(&bits[k], l));
                } else {
                    ans.push(0);
                }
            } else {
                let idx = q[1] as usize;
                let val = q[2];
                let old_d = depths[idx];
                let new_d = get_depth(val);
                if new_d != old_d {
                    if old_d <= MAX_K {
                        add(&mut bits[old_d], idx, -1);
                    }
                    if new_d <= MAX_K {
                        add(&mut bits[new_d], idx, 1);
                    }
                    depths[idx] = new_d;
                }
            }
        }
        ans
    }
}
