// @desc see:https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/

impl Solution {
    const MODULUS: u32 = 1_000_000_007;

    pub fn first_day_been_in_all_rooms(next_visit: Vec<i32>) -> i32 {
        let mut cache = next_visit;

        cache.pop();

        let mut sum = 0;

        for i in 0..cache.len() {
            let prev = cache[i].cast_unsigned() as usize;

            sum += sum + 2 + Self::MODULUS;
            sum -= cache.get(prev.wrapping_sub(1)).copied().unwrap_or(0).cast_unsigned();

            sum = sum.checked_sub(Self::MODULUS).unwrap_or(sum);
            sum = sum.checked_sub(Self::MODULUS).unwrap_or(sum);
            sum = sum.checked_sub(Self::MODULUS).unwrap_or(sum);

            cache[i] = sum as _;
        }

        sum as _
    }
}
