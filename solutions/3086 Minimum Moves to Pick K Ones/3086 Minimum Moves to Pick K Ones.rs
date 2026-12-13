// @desc see:https://leetcode.com/problems/minimum-moves-to-pick-k-ones/description/

impl Solution {
    pub fn minimum_moves(nums: Vec<i32>, k: i32, max_changes: i32) -> i64 {
        let n = nums.len();
        let mut cnt = vec![0i64; n + 1];
        let mut s = vec![0i64; n + 1];
        for i in 1..=n {
            let v = nums[i - 1] as i64;
            cnt[i] = cnt[i - 1] + v;
            s[i] = s[i - 1] + (i as i64) * v;
        }
        let mut ans = i64::MAX;
        for i in 1..=n {
            let mut t = 0i64;
            let mut need = k as i64 - nums[i - 1] as i64;
            for j in [i.wrapping_sub(1), i + 1] {
                if need > 0 && 1 <= j && j <= n && nums[j - 1] == 1 {
                    need -= 1;
                    t += 1;
                }
            }
            let c = need.min(max_changes as i64);
            need -= c;
            t += c * 2;
            if need <= 0 {
                ans = ans.min(t);
                continue;
            }
            let mut l = 2usize;
            let mut r = (i - 1).max(n - i);
            while l <= r {
                let mid = l + (r - l) / 2;
                let l1 = 1usize.max(i.saturating_sub(mid));
                let r1 = i.saturating_sub(2);
                let l2 = (n + 1).min(i + 2);
                let r2 = n.min(i + mid);
                let c1 = cnt[r1] - cnt[l1 - 1];
                let c2 = cnt[r2] - cnt[l2 - 1];
                if c1 + c2 >= need {
                    r = mid - 1;
                } else {
                    l = mid + 1;
                }
            }
            let l1 = 1usize.max(i.saturating_sub(l));
            let r1 = i.saturating_sub(2);
            let l2 = (n + 1).min(i + 2);
            let r2 = n.min(i + l);
            let c1 = cnt[r1] - cnt[l1 - 1];
            let c2 = cnt[r2] - cnt[l2 - 1];
            let t1 = c1 * (i as i64) - (s[r1] - s[l1 - 1]);
            let t2 = (s[r2] - s[l2 - 1]) - c2 * (i as i64);
            let extra = (c1 + c2 - need) * (l as i64);
            ans = ans.min(t + t1 + t2 - extra);
        }
        ans
    }
}
