// @desc see:https://leetcode.com/problems/assign-cookies/description/

impl Solution {
    pub fn find_content_children(g: Vec<i32>, s: Vec<i32>) -> i32 {
        let (mut g, mut s) = (g, s);

        g.sort_unstable();
        s.sort_unstable();

        let mut s = s.into_iter();
        let mut result = 0;

        for greed in g {
            loop {
                if let Some(size) = s.next() {
                    if greed <= size {
                        result += 1;

                        break;
                    }
                } else {
                    return result;
                }
            }
        }

        result
    }
}
