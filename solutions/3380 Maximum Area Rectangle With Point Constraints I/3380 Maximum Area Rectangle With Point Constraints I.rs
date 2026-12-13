// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/description/

impl Solution {
    pub fn max_rectangle_area(points: Vec<Vec<i32>>) -> i32 {
        let check = |x1: i32, y1: i32, x2: i32, y2: i32| -> bool {
            let mut cnt = 0;
            for p in &points {
                let (x, y) = (p[0], p[1]);
                if x < x1 || x > x2 || y < y1 || y > y2 {
                    continue;
                }
                if (x == x1 || x == x2) && (y == y1 || y == y2) {
                    cnt += 1;
                } else {
                    return false;
                }
            }
            cnt == 4
        };

        let mut ans = -1;
        for i in 0..points.len() {
            let (x1, y1) = (points[i][0], points[i][1]);
            for j in 0..i {
                let (x2, y2) = (points[j][0], points[j][1]);
                let (x3, y3) = (x1.min(x2), y1.min(y2));
                let (x4, y4) = (x1.max(x2), y1.max(y2));
                if check(x3, y3, x4, y4) {
                    ans = ans.max((x4 - x3) * (y4 - y3));
                }
            }
        }
        ans
    }
}
