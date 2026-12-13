// @desc see:https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn median_of_uniqueness_array(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i64;
        let target = (n * (n + 1) / 2 + 1) / 2;

        let mut l = 1usize;
        let mut r = nums.len();
        while l < r {
            let mid = l + (r - l) / 2;
            let mut cnt: HashMap<i32, i32> = HashMap::new();
            let mut left = 0usize;
            let mut k = 0i64;
            let mut ok = false;
            for (right, &x) in nums.iter().enumerate() {
                *cnt.entry(x).or_insert(0) += 1;
                while cnt.len() > mid {
                    let y = nums[left];
                    let e = cnt.get_mut(&y).unwrap();
                    *e -= 1;
                    if *e == 0 {
                        cnt.remove(&y);
                    }
                    left += 1;
                }
                k += (right - left + 1) as i64;
                if k >= target {
                    ok = true;
                    break;
                }
            }
            if ok {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
