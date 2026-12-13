// @desc see:https://leetcode.com/problems/sentence-screen-fitting/description/

impl Solution {
    pub fn words_typing(sentence: Vec<String>, rows: i32, cols: i32) -> i32 {
        let size: Vec<usize> = sentence.into_iter().map(|s| s.len()).collect();
        let n = size.len();
        let sum: usize = size.iter().sum::<usize>() + n;
        let mut i = 0;
        let rows = rows as usize;
        let cols = cols as usize;
        let mut res = 0;
        for _ in 0..rows {
            if size[i] <= cols {
                let m = cols / sum;
                res += m;
                let mut start = m * sum;
                if start + size[i] <= cols {
                    start += size[i];
                    i += 1;
                    if i == n {
                        i = 0;
                        res += 1;
                    }
                } else {
                    continue;
                }
                while start + size[i] < cols {
                    start += size[i] + 1;
                    i += 1;
                    if i == n {
                        i = 0;
                        res += 1;
                    }
                }
            } else {
                break;
            }
        }
        res as i32
    }
}
