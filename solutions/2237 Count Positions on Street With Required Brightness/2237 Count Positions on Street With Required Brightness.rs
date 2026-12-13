// @desc see:https://leetcode.com/problems/count-positions-on-street-with-required-brightness/description/

impl Solution {
    pub fn meet_requirement(n: i32, lights: Vec<Vec<i32>>, requirement: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut d = vec![0i32; n + 1];
        for e in &lights {
            let i = (e[0] - e[1]).max(0) as usize;
            let j = (e[0] + e[1]).min(n as i32 - 1) as usize;
            d[i] += 1;
            d[j + 1] -= 1;
        }
        let mut s = 0;
        let mut ans = 0;
        for (i, r) in requirement.into_iter().enumerate() {
            s += d[i];
            if s >= r {
                ans += 1;
            }
        }
        ans
    }
}
