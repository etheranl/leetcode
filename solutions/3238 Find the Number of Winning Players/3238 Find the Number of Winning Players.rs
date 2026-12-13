// @desc see:https://leetcode.com/problems/find-the-number-of-winning-players/description/

impl Solution {
    pub fn winning_player_count(n: i32, pick: Vec<Vec<i32>>) -> i32 {
        const COLORS: usize = 11;

        let mut counts = [0_u8; COLORS * 10];

        for pick in pick {
            let [player, color] = pick.try_into().ok().unwrap();

            counts[player.cast_unsigned() as usize * COLORS + color.cast_unsigned() as usize] += 1;
        }

        (0..n as _)
            .zip(counts.as_chunks::<COLORS>().0)
            .filter(|&(player, counts)| counts.iter().any(|&count| count > player))
            .count() as _
    }
}
