// @desc see:https://leetcode.com/problems/sum-of-sortable-integers/description/

impl Solution {
    pub fn sortable_integers(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut pref_max = vec![i32::MIN; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            pref_max[i + 1] = pref_max[i].max(x);
        }
        let mut suff_min = vec![i32::MAX; n + 1];
        for i in (0..n).rev() {
            suff_min[i] = nums[i].min(suff_min[i + 1]);
        }
        let mut pref_drop = vec![0usize; n];
        for i in 1..n {
            pref_drop[i] = pref_drop[i - 1] + usize::from(nums[i - 1] > nums[i]);
        }

        let check = |k: usize| -> bool {
            for start in (0..n).step_by(k) {
                let end = start + k - 1;
                let drops = pref_drop[end] - pref_drop[start]
                    + usize::from(nums[end] > nums[start]);
                if drops > 1 || pref_max[start] > suff_min[start] {
                    return false;
                }
            }
            true
        };

        let mut ans = 0i32;
        let mut i = 1usize;
        while i * i <= n {
            if n % i == 0 {
                if check(i) {
                    ans += i as i32;
                }
                if i != n / i && check(n / i) {
                    ans += (n / i) as i32;
                }
            }
            i += 1;
        }
        ans
    }
}
