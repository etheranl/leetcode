// @desc see:https://leetcode.com/problems/finding-the-number-of-visible-mountains/description/

impl Solution {
    pub fn visible_mountains(peaks: Vec<Vec<i32>>) -> i32 {
        let n = peaks.len();
        let mut arr: Vec<(i32, i32)> = peaks
            .iter()
            .map(|p| (p[0] - p[1], p[0] + p[1]))
            .collect();
        arr.sort_unstable_by(|a, b| a.0.cmp(&b.0).then_with(|| b.1.cmp(&a.1)));
        let mut cur = i32::MIN;
        let mut ans = 0;
        for i in 0..n {
            let (l, r) = arr[i];
            if r <= cur {
                continue;
            }
            cur = r;
            if !(i + 1 < n && l == arr[i + 1].0 && r == arr[i + 1].1) {
                ans += 1;
            }
        }
        ans
    }
}
