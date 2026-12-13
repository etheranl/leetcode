// @desc see:https://leetcode.com/problems/count-complete-substrings/description/

impl Solution {
    pub fn count_complete_substrings(word: String, k: i32) -> i32 {
        let k = k as usize;
        let count_segment = |seg: &[u8]| -> i32 {
            let m = seg.len();
            let mut ans = 0i32;
            for i in 1..=26 {
                let l = i * k;
                if l > m {
                    break;
                }
                let mut cnt = [0usize; 26];
                let mut exact_k = 0usize;
                for j in 0..l {
                    let c = (seg[j] - b'a') as usize;
                    if cnt[c] == k {
                        exact_k -= 1;
                    }
                    cnt[c] += 1;
                    if cnt[c] == k {
                        exact_k += 1;
                    }
                }
                if exact_k == i {
                    ans += 1;
                }
                for j in l..m {
                    let a = (seg[j] - b'a') as usize;
                    if cnt[a] == k {
                        exact_k -= 1;
                    }
                    cnt[a] += 1;
                    if cnt[a] == k {
                        exact_k += 1;
                    }

                    let b = (seg[j - l] - b'a') as usize;
                    if cnt[b] == k {
                        exact_k -= 1;
                    }
                    cnt[b] -= 1;
                    if cnt[b] == k {
                        exact_k += 1;
                    }

                    if exact_k == i {
                        ans += 1;
                    }
                }
            }
            ans
        };

        let bytes = word.as_bytes();
        let n = bytes.len();
        let mut ans = 0;
        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            while j < n && (bytes[j] as i32 - bytes[j - 1] as i32).abs() <= 2 {
                j += 1;
            }
            ans += count_segment(&bytes[i..j]);
            i = j;
        }
        ans
    }
}
