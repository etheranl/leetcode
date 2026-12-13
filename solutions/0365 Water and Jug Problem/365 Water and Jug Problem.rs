// @desc see:https://leetcode.com/problems/water-and-jug-problem/description/

impl Solution {
    fn gcd(mut x: i32, mut y: i32) -> i32 {
        while y != 0 {
            let next_y = x % y;

            x = y;
            y = next_y;
        }

        x
    }

    pub fn can_measure_water(x: i32, y: i32, z: i32) -> bool {
        z == 0 || (z <= x + y && z % Self::gcd(x, y) == 0)
    }
}
