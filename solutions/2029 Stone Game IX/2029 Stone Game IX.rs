// @desc see:https://leetcode.com/problems/stone-game-ix/description/

impl Solution {
    pub fn stone_game_ix(stones: Vec<i32>) -> bool {
        let mut counts = [0_u32; 3];

        for stone in stones {
            counts[usize::from(stone as u16 % 3)] += 1;
        }

        let [zero, one, two] = counts;
        let (x, y) = if two < one { (two, one) } else { (one, two) };

        if zero % 2 == 0 { x != 0 } else { y - x > 2 }
    }
}
