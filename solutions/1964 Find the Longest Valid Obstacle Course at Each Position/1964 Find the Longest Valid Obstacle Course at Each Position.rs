// @desc see:https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/description/

impl Solution {
    pub fn longest_obstacle_course_at_each_position(obstacles: Vec<i32>) -> Vec<i32> {
        let mut obstacles = obstacles;
        let mut lengths = Vec::with_capacity(obstacles.len());

        for height in &mut obstacles {
            let height_u32 = height.cast_unsigned();
            let i = lengths.partition_point(|&x| x <= height_u32);

            if let Some(value) = lengths.get_mut(i) {
                *value = height_u32;
            } else {
                lengths.push(height_u32);
            }

            *height = i as i32 + 1;
        }

        obstacles
    }
}
