// @desc see:https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/

impl Solution {
    pub fn make_string_good(s: String) -> i32 {
        let mut cnt = [0i32; 26];
        for b in s.bytes() {
            cnt[(b - b'a') as usize] += 1;
        }

        let mut targets = Vec::with_capacity(105);
        targets.push(cnt[0]);
        for i in 1..26 {
            let (x, y) = (cnt[i - 1], cnt[i]);
            targets.push(y);
            targets.push(x + y);
            targets.push((x + y) / 2);
            targets.push((x + y + 1) / 2);
        }
        targets.sort_unstable();
        targets.dedup();

        let mut ans = s.len() as i32;
        let mut f = [0i32; 27];
        for target in targets {
            f[25] = cnt[25].min((cnt[25] - target).abs());
            for i in (0..25).rev() {
                let x = cnt[i];
                if x == 0 {
                    f[i] = f[i + 1];
                    continue;
                }
                let mut best = f[i + 1] + x.min((x - target).abs());
                let y = cnt[i + 1];
                if y > 0 && y < target {
                    if x > target {
                        best = best.min(f[i + 2] + (x - target).max(target - y));
                    } else {
                        best = best.min(f[i + 2] + x.max(target - y));
                    }
                }
                f[i] = best;
            }
            ans = ans.min(f[0]);
        }
        ans
    }
}
