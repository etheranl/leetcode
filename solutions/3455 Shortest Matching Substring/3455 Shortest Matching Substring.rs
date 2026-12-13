// @desc see:https://leetcode.com/problems/shortest-matching-substring/description/

impl Solution {
    pub fn shortest_matching_substring(s: String, p: String) -> i32 {
        fn match_starts(s: &[u8], pat: &[u8]) -> Vec<usize> {
            let n = s.len();
            if pat.is_empty() {
                return (0..=n).collect();
            }
            let m = pat.len();
            let mut lps = vec![0usize; m];
            let (mut i, mut length) = (1usize, 0usize);
            while i < m {
                if pat[i] == pat[length] {
                    length += 1;
                    lps[i] = length;
                    i += 1;
                } else if length > 0 {
                    length = lps[length - 1];
                } else {
                    i += 1;
                }
            }

            let mut res = Vec::new();
            let (mut i, mut j) = (0usize, 0usize);
            while i < n {
                if s[i] == pat[j] {
                    i += 1;
                    j += 1;
                    if j == m {
                        res.push(i - m);
                        j = lps[j - 1];
                    }
                } else if j > 0 {
                    j = lps[j - 1];
                } else {
                    i += 1;
                }
            }
            res
        }

        let sb = s.as_bytes();
        let pb = p.as_bytes();
        let star = pb.iter().position(|&c| c == b'*').unwrap();
        let star2 = star + 1 + pb[star + 1..].iter().position(|&c| c == b'*').unwrap();
        let (a, b, c) = (&pb[..star], &pb[star + 1..star2], &pb[star2 + 1..]);

        let aa = match_starts(sb, a);
        let bb = match_starts(sb, b);
        let cc = match_starts(sb, c);

        let mut ans = sb.len() + 1;
        let (mut j, mut k) = (0usize, 0usize);
        for &i in &aa {
            while j < bb.len() && bb[j] < i + a.len() {
                j += 1;
            }
            if j == bb.len() {
                break;
            }
            while k < cc.len() && cc[k] < bb[j] + b.len() {
                k += 1;
            }
            if k == cc.len() {
                break;
            }
            ans = ans.min(cc[k] + c.len() - i);
        }

        if ans > sb.len() {
            -1
        } else {
            ans as i32
        }
    }
}
