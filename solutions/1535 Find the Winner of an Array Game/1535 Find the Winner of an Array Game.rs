// @desc see:https://leetcode.com/problems/find-the-winner-of-an-array-game/description/

impl Solution {
    pub fn get_winner(arr: Vec<i32>, k: i32) -> i32 {
        let mut iter = arr.iter().copied();
        let mut max = iter.next().unwrap();
        let mut wins = 0;

        for value in iter {
            if value > max {
                max = value;
                wins = 1;
            } else {
                wins += 1;
            }

            if wins == k {
                break;
            }
        }

        max
    }
}
