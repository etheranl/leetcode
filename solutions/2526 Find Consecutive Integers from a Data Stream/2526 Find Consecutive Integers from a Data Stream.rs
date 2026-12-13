// @desc see:https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/

pub struct DataStream {
    value: i32,
    k: u32,
    count: u32,
}

impl DataStream {
    fn new(value: i32, k: i32) -> Self {
        Self {
            value,
            k: k.cast_unsigned(),
            count: 0,
        }
    }

    fn consec(&mut self, num: i32) -> bool {
        if num == self.value {
            self.count += 1;
        } else {
            self.count = 0;
        }

        self.count >= self.k
    }
}
