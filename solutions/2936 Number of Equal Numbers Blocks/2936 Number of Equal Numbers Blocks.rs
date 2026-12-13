// @desc see:https://leetcode.com/problems/number-of-equal-numbers-blocks/description/

pub struct BigArray;

impl BigArray {
    pub fn at(&self, _index: i64) -> i32 {
        0
    }
    pub fn size(&self) -> i64 {
        0
    }
}

impl Solution {
    pub fn count_blocks(nums: &BigArray) -> i32 {
        let n = nums.size();
        let mut ans = 0;
        let mut i = 0i64;
        while i < n {
            let x = nums.at(i);
            let mut l = i;
            let mut r = n;
            while l < r {
                let mid = l + (r - l) / 2;
                if nums.at(mid) != x {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            i = l;
            ans += 1;
        }
        ans
    }
}
