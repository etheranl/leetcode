// @desc see:https://leetcode.com/problems/student-attendance-record-i/description/

impl Solution {
    pub fn check_record(s: String) -> bool {
        let mut absent = false;
        let mut late = 0;

        for c in s.bytes() {
            match c {
                b'A' => {
                    if absent {
                        return false;
                    }

                    absent = true;
                    late = 0;
                }
                b'L' => {
                    if late == 2 {
                        return false;
                    }

                    late += 1;
                }
                _ => late = 0,
            }
        }

        true
    }
}
