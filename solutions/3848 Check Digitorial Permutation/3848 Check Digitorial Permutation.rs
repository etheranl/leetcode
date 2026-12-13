// @desc see:https://leetcode.com/problems/check-digitorial-permutation/description/

impl Solution {
    pub fn is_digitorial_permutation(n: i32) -> bool {
        let mut fact = [1i32; 10];
        for i in 1..10 {
            fact[i] = fact[i - 1] * i as i32;
        }
        let mut x = 0;
        let mut y = n;
        while y > 0 {
            x += fact[(y % 10) as usize];
            y /= 10;
        }
        let mut a = x.to_string().into_bytes();
        let mut b = n.to_string().into_bytes();
        a.sort_unstable();
        b.sort_unstable();
        a == b
    }
}
