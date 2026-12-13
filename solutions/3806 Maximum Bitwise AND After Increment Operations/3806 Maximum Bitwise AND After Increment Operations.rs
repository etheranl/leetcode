// @desc see:https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/description/

impl Solution {
    pub fn maximum_and(nums: Vec<i32>, k: i32, m: i32) -> i32 {
        let max_val = (*nums.iter().max().unwrap() as i64) + k as i64;
        let mx = 64 - (max_val as u64).leading_zeros();
        let mut ans = 0i64;
        let mut cost = vec![0i64; nums.len()];
        let k64 = k as i64;
        let m_usize = m as usize;

        for bit in (0..mx).rev() {
            let target = ans | (1i64 << bit);
            for (i, &x) in nums.iter().enumerate() {
                let x64 = x as i64;
                let j = 64 - ((target & !x64) as u64).leading_zeros();
                let mask = (1i64 << j) - 1;
                cost[i] = (target & mask) - (x64 & mask);
            }
            cost.sort_unstable();
            let sum: i64 = cost[..m_usize].iter().sum();
            if sum <= k64 {
                ans = target;
            }
        }
        ans as i32
    }
}
