// @desc see:https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/

pub struct ArrayReader;
impl ArrayReader {
    pub fn get(&self, _index: i32) -> i32 {
        0
    }
}

impl Solution {
    pub fn search(reader: &ArrayReader, target: i32) -> i32 {
        let mut r = 1i32;
        while reader.get(r) < target {
            r <<= 1;
        }
        let mut l = r >> 1;
        while l < r {
            let mid = l + ((r - l) >> 1);
            if reader.get(mid) >= target {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if reader.get(l) == target { l } else { -1 }
    }
}
