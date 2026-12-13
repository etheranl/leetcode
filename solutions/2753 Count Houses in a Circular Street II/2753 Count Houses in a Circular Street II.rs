// @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/

pub struct Street;

impl Street {
    pub fn close_door(&mut self) {}
    pub fn is_door_open(&self) -> bool {
        false
    }
    pub fn move_right(&mut self) {}
}

impl Solution {
    pub fn house_count(street: &mut Street, k: i32) -> i32 {
        while !street.is_door_open() {
            street.move_right();
        }
        let mut ans = 0;
        for i in 1..=k {
            street.move_right();
            if street.is_door_open() {
                ans = i;
                street.close_door();
            }
        }
        ans
    }
}
