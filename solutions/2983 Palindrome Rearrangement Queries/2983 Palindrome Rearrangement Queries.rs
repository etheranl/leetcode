// @desc see:https://leetcode.com/problems/palindrome-rearrangement-queries/description/

impl Solution {
    pub fn can_make_palindrome_queries(s: String, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let m = n / 2;
        let s1 = &bytes[..m];
        let t: Vec<u8> = bytes[m..].iter().copied().rev().collect();

        let mut pre1 = vec![[0i32; 26]; m + 1];
        let mut pre2 = vec![[0i32; 26]; m + 1];
        let mut diff = vec![0i32; m + 1];
        for i in 1..=m {
            pre1[i] = pre1[i - 1];
            pre2[i] = pre2[i - 1];
            pre1[i][(s1[i - 1] - b'a') as usize] += 1;
            pre2[i][(t[i - 1] - b'a') as usize] += 1;
            diff[i] = diff[i - 1] + i32::from(s1[i - 1] != t[i - 1]);
        }

        let count_range = |pre: &[[i32; 26]], l: usize, r: usize| -> [i32; 26] {
            let mut cnt = [0i32; 26];
            for k in 0..26 {
                cnt[k] = pre[r][k] - pre[l][k];
            }
            cnt
        };

        let sub = |c1: [i32; 26], c2: [i32; 26]| -> Option<[i32; 26]> {
            let mut cnt = [0i32; 26];
            for i in 0..26 {
                cnt[i] = c1[i] - c2[i];
                if cnt[i] < 0 {
                    return None;
                }
            }
            Some(cnt)
        };

        let check = |pre1: &[[i32; 26]], pre2: &[[i32; 26]], a: usize, b: usize, c: usize, d: usize| -> bool {
            if diff[a] > 0 || diff[m] - diff[b.max(d) + 1] > 0 {
                return false;
            }
            if d <= b {
                return count_range(pre1, a, b + 1) == count_range(pre2, a, b + 1);
            }
            if b < c {
                return diff[c] - diff[b + 1] == 0
                    && count_range(pre1, a, b + 1) == count_range(pre2, a, b + 1)
                    && count_range(pre1, c, d + 1) == count_range(pre2, c, d + 1);
            }
            let cnt1 = sub(count_range(pre1, a, b + 1), count_range(pre2, a, c));
            let cnt2 = sub(count_range(pre2, c, d + 1), count_range(pre1, b + 1, d + 1));
            cnt1.is_some() && cnt1 == cnt2
        };

        queries
            .into_iter()
            .map(|q| {
                let (a, b) = (q[0] as usize, q[1] as usize);
                let (c, d) = (n - 1 - q[3] as usize, n - 1 - q[2] as usize);
                if a <= c {
                    check(&pre1, &pre2, a, b, c, d)
                } else {
                    check(&pre2, &pre1, c, d, a, b)
                }
            })
            .collect()
    }
}
