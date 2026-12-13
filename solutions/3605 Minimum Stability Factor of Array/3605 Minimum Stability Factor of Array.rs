// @desc see:https://leetcode.com/problems/minimum-stability-factor-of-array/description/

impl Solution {
    pub fn min_stable(mut nums: Vec<i32>, max_c: i32) -> i32 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while a != 0 {
                let t = b % a;
                b = a;
                a = t;
            }
            b
        }

        let n = nums.len();
        let mut left_min = vec![0usize; n];
        let mut left = 0usize;
        let mut bottom = 0usize;
        let mut right_gcd = 0i32;

        for i in 0..n {
            right_gcd = gcd(right_gcd, nums[i]);
            while left <= i && gcd(nums[left], right_gcd) == 1 {
                if bottom <= left {
                    for j in (left + 1..i).rev() {
                        nums[j] = gcd(nums[j], nums[j + 1]);
                    }
                    bottom = i;
                    right_gcd = 0;
                }
                left += 1;
            }
            left_min[i] = left;
        }

        let mut lo = 0usize;
        let mut hi = n / (max_c as usize + 1);
        while lo < hi {
            let upper = lo + (hi - lo) / 2;
            let mut c = max_c;
            let mut i = upper;
            let mut ok = true;
            while i < n {
                if i + 1 - left_min[i] > upper {
                    if c == 0 {
                        ok = false;
                        break;
                    }
                    c -= 1;
                    i += upper + 1;
                } else {
                    i += 1;
                }
            }
            if ok {
                hi = upper;
            } else {
                lo = upper + 1;
            }
        }

        lo as i32
    }
}
