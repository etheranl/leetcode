// @desc see:https://leetcode.com/problems/lexicographically-largest-power-array/description/

impl Solution {
    pub fn largest_power(nums: Vec<i32>) -> Vec<i32> {
        let mut ans = vec![0i32; 15];
        let mx = *nums.iter().max().unwrap_or(&0) as u32;
        let max_width = (32 - mx.leading_zeros()) as usize;
        let mut groups = vec![nums];

        for i in (0..max_width).rev() {
            let mut nxt = Vec::new();
            let mut cnt = 0usize;
            for (j, a) in groups.iter().enumerate() {
                let mut ones = Vec::new();
                let mut zeros = Vec::new();
                for &x in a {
                    if (x >> i) & 1 > 0 {
                        ones.push(x);
                    } else {
                        zeros.push(x);
                    }
                }
                cnt += ones.len();
                if !ones.is_empty() {
                    nxt.push(ones);
                }
                if !zeros.is_empty() {
                    nxt.push(zeros);
                    nxt.extend_from_slice(&groups[j + 1..]);
                    break;
                }
            }
            ans[14 - i] = cnt as i32;
            groups = nxt;
        }

        ans
    }
}
