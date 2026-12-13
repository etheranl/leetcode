// @desc see:https://leetcode.com/problems/lexicographically-maximum-mex-array/description/

use std::collections::VecDeque;

impl Solution {
    pub fn maximum_mex(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut pos = vec![VecDeque::new(); n + 1];
        for (i, &x) in nums.iter().enumerate() {
            if x >= 0 && (x as usize) < n {
                pos[x as usize].push_back(i);
            }
        }

        let mut ans = Vec::new();
        let mut i = 0;
        while i < n {
            let start = i;
            let mut mex = 0;
            loop {
                while let Some(&p) = pos[mex].front() {
                    if p < start {
                        pos[mex].pop_front();
                    } else {
                        break;
                    }
                }
                if let Some(&p) = pos[mex].front() {
                    i = i.max(p);
                    mex += 1;
                } else {
                    break;
                }
            }
            ans.push(mex as i32);
            i += 1;
        }
        ans
    }
}
