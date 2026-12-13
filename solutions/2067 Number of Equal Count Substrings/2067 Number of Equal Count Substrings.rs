// @desc see:https://leetcode.com/problems/number-of-equal-count-substrings/description/

impl Solution {
    pub fn equal_count_substrings(s: String, count: i32) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let count_usize = count as usize;
        let mut ans = 0;
        for i in 1..27 {
            let k = i * count_usize;
            if k > n {
                break;
            }
            let mut cnt = [0i32; 26];
            let mut t = 0i32;
            for j in 0..n {
                let a = (s[j] - b'a') as usize;
                cnt[a] += 1;
                if cnt[a] == count {
                    t += 1;
                } else if cnt[a] == count + 1 {
                    t -= 1;
                }
                if j >= k {
                    let b = (s[j - k] - b'a') as usize;
                    cnt[b] -= 1;
                    if cnt[b] == count {
                        t += 1;
                    } else if cnt[b] == count - 1 {
                        t -= 1;
                    }
                }
                if t == i as i32 {
                    ans += 1;
                }
            }
        }
        ans
    }
}
