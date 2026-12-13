// @desc see:https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/

#[derive(Default)]
struct Trie {
    children: [Option<Box<Trie>>; 26],
}

impl Solution {
    pub fn count_distinct(s: String) -> i32 {
        let n = s.len();
        let s: Vec<u8> = s.bytes().collect();
        let mut root: Trie = Trie::default();
        let mut res = 0;
        for i in 0..n {
            let mut cur = &mut root;
            for j in i..n {
                if cur.children[(s[j] - b'a') as usize].is_none() {
                    cur.children[(s[j] - b'a') as usize] = Some(Box::new(Trie::default()));
                    res += 1;
                }
                cur = cur.children[(s[j] - b'a') as usize].as_mut().unwrap();
            }
        }
        res
    }
}
