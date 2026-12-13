// @desc see:https://leetcode.com/problems/next-palindrome-using-same-digits/description/

impl Solution {
    pub fn next_palindrome(num: String) -> String {
        fn next_permutation(slice: &mut [u8]) -> bool {
            let n = slice.len();
            if n < 2 {
                return false;
            }
            let mut i = n - 2;
            while slice[i] >= slice[i + 1] {
                if i == 0 {
                    return false;
                }
                i -= 1;
            }
            let mut j = n - 1;
            while slice[j] <= slice[i] {
                j -= 1;
            }
            slice.swap(i, j);
            slice[i + 1..].reverse();
            true
        }

        let mut bytes = num.into_bytes();
        let n = bytes.len();
        if !next_permutation(&mut bytes[..n / 2]) {
            return String::new();
        }
        for i in 0..n / 2 {
            bytes[n - 1 - i] = bytes[i];
        }
        String::from_utf8(bytes).unwrap()
    }
}
