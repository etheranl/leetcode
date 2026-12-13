// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/

impl Solution {
    pub fn lexicographically_smallest_string(s: String) -> String {
        fn is_consecutive(x: u8, y: u8) -> bool {
            let d = x.abs_diff(y);
            d == 1 || d == 25
        }

        let b = s.as_bytes();
        let n = b.len();
        let mut can_be_empty = vec![vec![false; n]; n + 1];

        for i in (0..n.saturating_sub(1)).rev() {
            can_be_empty[i + 1][i] = true;
            for j in (i + 1..n).step_by(2) {
                if is_consecutive(b[i], b[j]) && can_be_empty[i + 1][j - 1] {
                    can_be_empty[i][j] = true;
                    continue;
                }
                let mut k = i + 1;
                while k + 1 < j {
                    if can_be_empty[i][k] && can_be_empty[k + 1][j] {
                        can_be_empty[i][j] = true;
                        break;
                    }
                    k += 2;
                }
            }
        }

        let mut f = vec![String::new(); n + 1];
        for i in (0..n).rev() {
            let mut res = String::with_capacity(1 + f[i + 1].len());
            res.push(b[i] as char);
            res.push_str(&f[i + 1]);
            for j in (i + 1..n).step_by(2) {
                if can_be_empty[i][j] && f[j + 1] < res {
                    res = f[j + 1].clone();
                }
            }
            f[i] = res;
        }

        f.swap_remove(0)
    }
}
