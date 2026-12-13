// @desc see:https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-ii/description/

impl Solution {
    pub fn longest_palindrome(s: String, t: String) -> i32 {
        fn calc(bytes: &[u8]) -> Vec<usize> {
            let n = bytes.len();
            let mut g = vec![0usize; n];
            let expand = |g: &mut [usize], mut l: isize, mut r: usize| {
                while l >= 0 && r < n && bytes[l as usize] == bytes[r] {
                    let lu = l as usize;
                    g[lu] = g[lu].max(r - lu + 1);
                    l -= 1;
                    r += 1;
                }
            };
            for i in 0..n {
                expand(&mut g, i as isize, i);
                expand(&mut g, i as isize, i + 1);
            }
            g
        }

        let sb = s.as_bytes();
        let tb: Vec<u8> = t.bytes().rev().collect();
        let (m, n) = (sb.len(), tb.len());
        let g1 = calc(sb);
        let g2 = calc(&tb);

        let mut ans = g1
            .iter()
            .copied()
            .max()
            .unwrap_or(0)
            .max(g2.iter().copied().max().unwrap_or(0));

        let mut f = vec![vec![0usize; n + 1]; m + 1];
        for i in 1..=m {
            for j in 1..=n {
                if sb[i - 1] == tb[j - 1] {
                    f[i][j] = f[i - 1][j - 1] + 1;
                    let a = if i < m { g1[i] } else { 0 };
                    let b = if j < n { g2[j] } else { 0 };
                    ans = ans.max(f[i][j] * 2 + a.max(b));
                }
            }
        }

        ans as i32
    }
}
