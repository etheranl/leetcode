// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/

pub struct InfiniteStream;

impl InfiniteStream {
    pub fn next(&mut self) -> i32 {
        0
    }
}

impl Solution {
    pub fn find_pattern(stream: &mut InfiniteStream, pattern: Vec<i32>) -> i32 {
        let m = pattern.len();
        let mut lps = vec![0usize; m];
        let mut len = 0usize;
        for i in 1..m {
            while len > 0 && pattern[i] != pattern[len] {
                len = lps[len - 1];
            }
            if pattern[i] == pattern[len] {
                len += 1;
                lps[i] = len;
            }
        }
        let mut pat_idx = 0usize;
        for stream_idx in 0usize.. {
            let bit = stream.next();
            while pat_idx > 0 && pattern[pat_idx] != bit {
                pat_idx = lps[pat_idx - 1];
            }
            if pattern[pat_idx] == bit {
                pat_idx += 1;
            }
            if pat_idx == m {
                return (stream_idx + 1 - m) as i32;
            }
        }
        unreachable!()
    }
}
