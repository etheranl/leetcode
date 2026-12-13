// @desc see:https://leetcode.com/problems/flatten-2d-vector/description/

struct Vector2D {
    array: Vec<i32>,
    count: usize,
}

impl Vector2D {
    fn new(v: Vec<Vec<i32>>) -> Self {
        let mut array = vec![];
        for row in v {
            for col in row {
                array.push(col);
            }
        }
        Vector2D { array, count: 0 }
    }
    fn next(&mut self) -> i32 {
        let res = self.array[self.count];
        self.count += 1;
        res
    }
    fn has_next(&self) -> bool {
        self.count < self.array.len()
    }
}
