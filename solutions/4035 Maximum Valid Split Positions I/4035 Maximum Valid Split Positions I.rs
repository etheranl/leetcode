// @desc see:https://leetcode.com/problems/maximum-valid-split-positions-i/description/

impl Solution {
    fn gcd(mut a: i32, mut b: i32) -> i32 {
        while b != 0 {
            let t = a % b;
            a = b;
            b = t;
        }
        a
    }

    fn calc(arr: &[i32]) -> i32 {
        let m = arr.len();
        if m < 2 {
            return 0;
        }
        let mut pre = vec![0; m];
        let mut suf = vec![0; m];
        pre[0] = arr[0];
        for i in 1..m {
            pre[i] = Self::gcd(pre[i - 1], arr[i]);
        }
        suf[m - 1] = arr[m - 1];
        for i in (0..m - 1).rev() {
            suf[i] = Self::gcd(suf[i + 1], arr[i]);
        }
        let mut ans = 0;
        for i in 0..m - 1 {
            if pre[i] == suf[i + 1] {
                ans += 1;
            }
        }
        ans
    }

    pub fn max_valid_splits(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = Self::calc(&nums);
        let mut arr = Vec::with_capacity(n);
        for del in 0..n {
            arr.clear();
            for (i, &x) in nums.iter().enumerate() {
                if i != del {
                    arr.push(x);
                }
            }
            ans = ans.max(Self::calc(&arr));
        }
        ans
    }
}
