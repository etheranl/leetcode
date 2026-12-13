// @desc see:https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/description/

impl Solution {
    pub fn maximum_sum(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut g: [Vec<i32>; 3] = Default::default();
        for x in nums {
            g[x.rem_euclid(3) as usize].push(x);
        }
        let mut ans = 0;
        for a in 0..3 {
            if let Some(x) = g[a].pop() {
                for b in 0..3 {
                    if let Some(y) = g[b].pop() {
                        let c = (3 - (a + b) % 3) % 3;
                        if let Some(&z) = g[c].last() {
                            ans = ans.max(x + y + z);
                        }
                        g[b].push(y);
                    }
                }
                g[a].push(x);
            }
        }
        ans
    }
}
