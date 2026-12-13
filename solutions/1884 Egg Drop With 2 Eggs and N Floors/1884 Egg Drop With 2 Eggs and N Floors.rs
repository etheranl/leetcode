// @desc see:https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/description/

impl Solution {
    pub fn two_egg_drop(n: i32) -> i32 {
        let n = n.cast_unsigned() as usize + 1;
        let mut cache = vec![0_u16; n].into_boxed_slice();

        for i in 1..n {
            cache[i] = (0..)
                .zip(cache[..i].iter().rev())
                .map(|(x, &y)| x.max(y))
                .min()
                .unwrap()
                + 1;
        }

        i32::from(*cache.last().unwrap())
    }
}
