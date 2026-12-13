// @desc see:https://leetcode.com/problems/find-longest-self-contained-substring/description/

impl Solution {
    pub fn max_substring_length(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut first = [usize::MAX; 26];
        let mut last = [0usize; 26];

        for (i, &b) in bytes.iter().enumerate() {
            let c = (b - b'a') as usize;
            if first[c] == usize::MAX {
                first[c] = i;
            }
            last[c] = i;
        }

        let mut ans = -1i32;
        for &i in &first {
            if i == usize::MAX {
                continue;
            }
            let mut mx = last[(bytes[i] - b'a') as usize];
            for j in i..n {
                let c = (bytes[j] - b'a') as usize;
                if first[c] < i {
                    break;
                }
                mx = mx.max(last[c]);
                if mx == j && j - i + 1 < n {
                    ans = ans.max((j - i + 1) as i32);
                }
            }
        }
        ans
    }
}
