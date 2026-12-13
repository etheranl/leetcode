// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-i/description/

pub struct InfiniteStream;

impl InfiniteStream {
    pub fn next(&mut self) -> i32 {
        0
    }
}

impl Solution {
    pub fn find_pattern(stream: &mut InfiniteStream, pattern: Vec<i32>) -> i32 {
        let m = pattern.len();
        let half = m >> 1;
        let mask1 = (1u64 << half) - 1;
        let mask2 = (1u64 << (m - half)) - 1;
        let mut a = 0u64;
        let mut b = 0u64;
        for i in 0..half {
            a |= (pattern[i] as u64) << (half - 1 - i);
        }
        for i in half..m {
            b |= (pattern[i] as u64) << (m - 1 - i);
        }
        let mut x = 0u64;
        let mut y = 0u64;
        for i in 1usize.. {
            let v = stream.next() as u64;
            y = (y << 1) | v;
            let carry = (y >> (m - half)) & 1;
            y &= mask2;
            x = ((x << 1) | carry) & mask1;
            if i >= m && a == x && b == y {
                return (i - m) as i32;
            }
        }
        unreachable!()
    }
}
