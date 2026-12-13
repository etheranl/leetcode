// @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street/description/

pub struct Street;

impl Street {
    pub fn open_door(&mut self) {}
    pub fn close_door(&mut self) {}
    pub fn is_door_open(&self) -> bool {
        false
    }
    pub fn move_right(&mut self) {}
    pub fn move_left(&mut self) {}
}

impl Solution {
    pub fn house_count(street: &mut Street, k: i32) -> i32 {
        for _ in 0..k {
            street.open_door();
            street.move_left();
        }
        let mut ans = 0;
        while street.is_door_open() {
            ans += 1;
            street.close_door();
            street.move_left();
        }
        ans
    }
}
