// @desc see:https://leetcode.com/problems/shortest-word-distance-iii/description/

use std::collections::HashMap;

impl Solution {
    pub fn shortest_word_distance(words: Vec<String>, word1: String, word2: String) -> i32 {
        let mut hm: HashMap<String, Vec<usize>> = HashMap::new();
        for (i, word) in words.into_iter().enumerate() {
            hm.entry(word).or_default().push(i);
        }
        let mut min = std::usize::MAX;
        let indexes1 = &hm[&word1];
        let indexes2 = &hm[&word2];
        let n1 = indexes1.len();
        let n2 = indexes2.len();
        if word1 == word2 {
            for i in 1..n1 {
                min = min.min(indexes1[i] - indexes1[i - 1]);
            }
        } else {
            let mut i1 = 0;
            let mut i2 = 0;
            while i1 < n1 && i2 < n2 {
                if indexes1[i1] < indexes2[i2] {
                    min = min.min(indexes2[i2] - indexes1[i1]);
                    i1 += 1;
                } else {
                    min = min.min(indexes1[i1] - indexes2[i2]);
                    i2 += 1;
                }
            }
        }
        min as i32
    }
}
