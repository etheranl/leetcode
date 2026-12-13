// @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let ku = k as usize;
        let k64 = k as i64;
        let mut p = vec![0usize; n + 1];
        for i in 0..n {
            p[i + 1] = (p[i] as i64 + nums[i] as i64).rem_euclid(k64) as usize;
        }

        let mut first = vec![usize::MAX; ku];
        for (i, &rem) in p.iter().enumerate() {
            if first[rem] == usize::MAX {
                first[rem] = i;
            }
        }

        let mut order: Vec<usize> = (0..ku).filter(|&q| first[q] != usize::MAX).collect();
        order.sort_unstable_by_key(|&q| first[q]);

        let mut pos = vec![0usize; ku];
        let mut best = first.clone();

        let mut ans = 0usize;
        for (i, &x) in nums.iter().enumerate() {
            let a = (x as i64).rem_euclid(k64) as usize;
            while pos[a] < order.len() && first[order[pos[a]]] <= i {
                let q = order[pos[a]];
                pos[a] += 1;
                let t = (q + 2 * a) % ku;
                best[t] = best[t].min(first[q]);
            }
            let s = p[i + 1];
            if best[s] != usize::MAX {
                ans = ans.max(i + 1 - best[s]);
            }
        }

        ans as i32
    }
}
