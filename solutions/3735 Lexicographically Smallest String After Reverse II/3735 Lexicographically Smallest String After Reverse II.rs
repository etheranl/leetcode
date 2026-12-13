// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/

impl Solution {
    pub fn lex_smallest(s: String) -> String {
        let bytes = s.as_bytes();
        let n = bytes.len();
        const MOD1: i64 = 67_108_859;
        const B1: i64 = 31;
        const MOD2: i64 = 67_108_837;
        const B2: i64 = 37;

        let mut p1 = vec![0i64; n + 1];
        let mut s1 = vec![0i64; n + 1];
        let mut b1 = vec![0i64; n + 1];
        let mut p2 = vec![0i64; n + 1];
        let mut s2 = vec![0i64; n + 1];
        let mut b2 = vec![0i64; n + 1];
        b1[0] = 1;
        b2[0] = 1;

        let mut mn_code = u8::MAX;
        for i in 0..n {
            let code = bytes[i];
            if code < mn_code {
                mn_code = code;
            }
            let v = (code - b'a' + 1) as i64;
            p1[i + 1] = (p1[i] * B1 + v) % MOD1;
            p2[i + 1] = (p2[i] * B2 + v) % MOD2;
            b1[i + 1] = (b1[i] * B1) % MOD1;
            b2[i + 1] = (b2[i] * B2) % MOD2;
        }
        for i in (0..n).rev() {
            let v = (bytes[i] - b'a' + 1) as i64;
            s1[i] = (s1[i + 1] * B1 + v) % MOD1;
            s2[i] = (s2[i + 1] * B2 + v) % MOD2;
        }

        let pref_hash1 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = p1[r + 1] - (p1[l] * b1[r - l + 1]) % MOD1;
            if h < 0 { h + MOD1 } else { h }
        };
        let suf_hash1 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = s1[l] - (s1[r + 1] * b1[r - l + 1]) % MOD1;
            if h < 0 { h + MOD1 } else { h }
        };
        let pref_hash2 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = p2[r + 1] - (p2[l] * b2[r - l + 1]) % MOD2;
            if h < 0 { h + MOD2 } else { h }
        };
        let suf_hash2 = |l: usize, r: usize| -> i64 {
            if l > r {
                return 0;
            }
            let h = s2[l] - (s2[r + 1] * b2[r - l + 1]) % MOD2;
            if h < 0 { h + MOD2 } else { h }
        };

        let total_hash = |k: usize, t: u8, l: usize| -> (i64, i64) {
            if t == 0 {
                if l <= k {
                    (suf_hash1(k - l, k - 1), suf_hash2(k - l, k - 1))
                } else {
                    let h1 = (suf_hash1(0, k - 1) * b1[l - k] + pref_hash1(k, l - 1)) % MOD1;
                    let h2 = (suf_hash2(0, k - 1) * b2[l - k] + pref_hash2(k, l - 1)) % MOD2;
                    (h1, h2)
                }
            } else {
                let nk = n - k;
                if l <= nk {
                    (pref_hash1(0, l - 1), pref_hash2(0, l - 1))
                } else {
                    let h1 = (pref_hash1(0, nk - 1) * b1[l - nk]
                        + suf_hash1(n - (l - nk), n - 1))
                        % MOD1;
                    let h2 = (pref_hash2(0, nk - 1) * b2[l - nk]
                        + suf_hash2(n - (l - nk), n - 1))
                        % MOD2;
                    (h1, h2)
                }
            }
        };

        let get_char = |k: usize, t: u8, idx: usize| -> u8 {
            if t == 0 {
                bytes[if idx < k { k - 1 - idx } else { idx }]
            } else {
                let nk = n - k;
                bytes[if idx < nk { idx } else { n - 1 - (idx - nk) }]
            }
        };

        let mut best_k = 1usize;
        let mut best_t = 0u8;

        let is_less = |k: usize, t: u8, best_k: usize, best_t: u8| -> bool {
            let mut left = 0isize;
            let mut right = (n as isize) - 1;
            while left <= right {
                let mid = (left + right) >> 1;
                let l = (mid + 1) as usize;
                if total_hash(k, t, l) != total_hash(best_k, best_t, l) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }
            let pos = left as usize;
            pos < n && get_char(k, t, pos) < get_char(best_k, best_t, pos)
        };

        for k in 1..=n {
            if bytes[k - 1] != mn_code {
                continue;
            }
            if is_less(k, 0, best_k, best_t) {
                best_k = k;
                best_t = 0;
            }
        }
        let last_code = bytes[n - 1];
        for k in 1..=n {
            if bytes[n - k] < last_code {
                continue;
            }
            if is_less(k, 1, best_k, best_t) {
                best_k = k;
                best_t = 1;
            }
        }

        let mut out = Vec::with_capacity(n);
        if best_t == 0 {
            out.extend(bytes[..best_k].iter().rev().copied());
            out.extend_from_slice(&bytes[best_k..]);
        } else {
            out.extend_from_slice(&bytes[..n - best_k]);
            out.extend(bytes[n - best_k..].iter().rev().copied());
        }
        String::from_utf8(out).unwrap()
    }
}
