// @desc see:https://leetcode.com/problems/count-magical-substring-pairs-ii/description/

impl Solution {
    pub fn count_magical_pairs(s: String) -> i64 {
        fn calc(b: &[u8]) -> Vec<[i64; 27]> {
            let n = b.len();
            let mut f = vec![[0i64; 27]; n];
            for k in 1..=26 {
                let mut cnt = [0usize; 26];
                let (mut l, mut distinct) = (0usize, 0usize);
                for r in 0..n {
                    let c = (b[r] - b'a') as usize;
                    if cnt[c] == 0 {
                        distinct += 1;
                    }
                    cnt[c] += 1;
                    while distinct > k {
                        let lc = (b[l] - b'a') as usize;
                        cnt[lc] -= 1;
                        if cnt[lc] == 0 {
                            distinct -= 1;
                        }
                        l += 1;
                    }
                    f[r][k] = (r - l + 1) as i64;
                }
            }
            f
        }

        let b = s.as_bytes();
        let n = b.len();
        if n < 2 {
            return 0;
        }
        let left = calc(b);
        let mut rev = b.to_vec();
        rev.reverse();
        let right = calc(&rev);

        let mut ans = 0i64;
        for j in 0..n - 1 {
            let r = n - 2 - j;
            for k in 1..=26 {
                ans += (left[j][k] - left[j][k - 1]) * (right[r][k] - right[r][k - 1]);
            }
        }
        ans
    }
}
