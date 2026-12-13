// @desc see:https://leetcode.com/problems/word-squares-ii/description/

impl Solution {
    pub fn word_squares(mut words: Vec<String>) -> Vec<Vec<String>> {
        words.sort_unstable();
        let n = words.len();
        let mut ans = Vec::new();
        for i in 0..n {
            let top = words[i].as_bytes();
            for j in 0..n {
                if j == i {
                    continue;
                }
                let left = words[j].as_bytes();
                if top[0] != left[0] {
                    continue;
                }
                for k in 0..n {
                    if k == j || k == i {
                        continue;
                    }
                    let right = words[k].as_bytes();
                    if top[3] != right[0] {
                        continue;
                    }
                    for h in 0..n {
                        if h == k || h == j || h == i {
                            continue;
                        }
                        let bottom = words[h].as_bytes();
                        if bottom[0] == left[3] && bottom[3] == right[3] {
                            ans.push(vec![
                                words[i].clone(),
                                words[j].clone(),
                                words[k].clone(),
                                words[h].clone(),
                            ]);
                        }
                    }
                }
            }
        }
        ans
    }
}
