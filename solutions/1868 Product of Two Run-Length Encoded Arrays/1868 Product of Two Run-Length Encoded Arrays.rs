// @desc see:https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/

impl Solution {
    pub fn find_rle_array(encoded1: Vec<Vec<i32>>, encoded2: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut ans: Vec<Vec<i32>> = Vec::new();
        let mut j = 0usize;
        let mut rem2 = encoded2[0][1];
        for e in encoded1 {
            let vi = e[0];
            let mut fi = e[1];
            while fi > 0 {
                let f = fi.min(rem2);
                let v = vi * encoded2[j][0];
                if let Some(last) = ans.last_mut()
                    && last[0] == v
                {
                    last[1] += f;
                } else {
                    ans.push(vec![v, f]);
                }
                fi -= f;
                rem2 -= f;
                if rem2 == 0 {
                    j += 1;
                    if j < encoded2.len() {
                        rem2 = encoded2[j][1];
                    }
                }
            }
        }
        ans
    }
}
