// @desc see:https://leetcode.com/problems/frequency-balance-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn get_length(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 1usize;
        for l in 0..n {
            let mut cnt: HashMap<i32, usize> = HashMap::new();
            let mut freq: HashMap<usize, usize> = HashMap::new();
            for r in l..n {
                let x = nums[r];
                let c = *cnt.get(&x).unwrap_or(&0);
                if c > 0 {
                    let f = freq.get_mut(&c).unwrap();
                    *f -= 1;
                    if *f == 0 {
                        freq.remove(&c);
                    }
                }
                let cx = c + 1;
                cnt.insert(x, cx);
                *freq.entry(cx).or_insert(0) += 1;

                if cnt.len() == 1
                    || (freq.len() == 2
                        && (freq.contains_key(&(cx * 2))
                            || (cx % 2 == 0 && freq.contains_key(&(cx / 2)))))
                {
                    ans = ans.max(r - l + 1);
                }
            }
        }
        ans as i32
    }
}
