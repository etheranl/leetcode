// @desc see:https://leetcode.com/problems/lexicographically-smallest-generated-string/description/

impl Solution {
    pub fn generate_string(str1: String, str2: String) -> String {
        let s = str1.as_bytes();
        let t = str2.as_bytes();
        let (n, m) = (s.len(), t.len());
        let mut ans = vec![b'a'; n + m - 1];
        let mut fixed = vec![false; n + m - 1];

        for (i, &b) in s.iter().enumerate() {
            if b != b'T' {
                continue;
            }
            for (j, &c) in t.iter().enumerate() {
                let k = i + j;
                if fixed[k] && ans[k] != c {
                    return String::new();
                }
                ans[k] = c;
                fixed[k] = true;
            }
        }

        for (i, &b) in s.iter().enumerate() {
            if b != b'F' || &ans[i..i + m] != t {
                continue;
            }
            let mut ok = false;
            for j in (i..i + m).rev() {
                if !fixed[j] {
                    ans[j] = b'b';
                    ok = true;
                    break;
                }
            }
            if !ok {
                return String::new();
            }
        }

        String::from_utf8(ans).unwrap()
    }
}
