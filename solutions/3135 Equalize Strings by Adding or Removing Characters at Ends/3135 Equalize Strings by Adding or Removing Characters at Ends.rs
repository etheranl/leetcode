// @desc see:https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/

impl Solution {
    pub fn min_operations(initial: String, target: String) -> i32 {
        let a = initial.as_bytes();
        let b = target.as_bytes();
        let (m, n) = (a.len(), b.len());
        let mut f = vec![0usize; n + 1];
        let mut mx = 0usize;

        for &ca in a {
            for j in (0..n).rev() {
                if ca == b[j] {
                    f[j + 1] = f[j] + 1;
                    mx = mx.max(f[j + 1]);
                } else {
                    f[j + 1] = 0;
                }
            }
        }
        (m + n - 2 * mx) as i32
    }
}
