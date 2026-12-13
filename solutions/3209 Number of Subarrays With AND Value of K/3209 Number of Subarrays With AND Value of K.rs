// @desc see:https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let mut ans = 0i64;
        let mut pre: Vec<(i32, i64)> = Vec::new();
        for x in nums {
            let mut cur: Vec<(i32, i64)> = Vec::with_capacity(pre.len() + 1);
            for &(y, c) in &pre {
                let ny = y & x;
                if let Some(last) = cur.last_mut() {
                    if last.0 == ny {
                        last.1 += c;
                        continue;
                    }
                }
                cur.push((ny, c));
            }
            if let Some(last) = cur.last_mut() {
                if last.0 == x {
                    last.1 += 1;
                } else {
                    cur.push((x, 1));
                }
            } else {
                cur.push((x, 1));
            }
            for &(y, c) in &cur {
                if y == k {
                    ans += c;
                }
            }
            pre = cur;
        }
        ans
    }
}
