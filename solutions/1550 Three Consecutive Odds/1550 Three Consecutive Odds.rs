// @desc see:https://leetcode.com/problems/three-consecutive-odds/description/

impl Solution {
    pub fn three_consecutive_odds(arr: Vec<i32>) -> bool {
        let mut iter = arr.iter().map(|&x| x & 1 != 0);

        while let Some(is_odd) = iter.next() {
            if is_odd {
                if let Some(is_odd) = iter.next() {
                    if is_odd {
                        if let Some(is_odd) = iter.next() {
                            if is_odd {
                                return true;
                            }
                        } else {
                            break;
                        }
                    }
                } else {
                    break;
                }
            }
        }

        false
    }
}
