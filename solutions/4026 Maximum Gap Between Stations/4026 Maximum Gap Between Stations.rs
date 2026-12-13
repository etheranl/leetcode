// @desc see:https://leetcode.com/problems/maximum-gap-between-stations/description/

impl Solution {
    pub fn maximum_gap(skill: String, station: String) -> i32 {
        let skill = skill.as_bytes();
        let station = station.as_bytes();
        let n = skill.len();
        let m = station.len();

        let mut suf = vec![0usize; n];
        let mut j = m - 1;
        for i in (1..n).rev() {
            while station[j] != skill[i] {
                j -= 1;
            }
            suf[i] = j;
            j = j.saturating_sub(1);
        }

        let mut ans = 0usize;
        let mut pre = 0usize;
        for i in 0..n - 1 {
            while station[pre] != skill[i] {
                pre += 1;
            }
            ans = ans.max(suf[i + 1] - pre);
            pre += 1;
        }

        ans as i32
    }
}
