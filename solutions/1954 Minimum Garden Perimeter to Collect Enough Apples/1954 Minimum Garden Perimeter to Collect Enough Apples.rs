// @desc see:https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/

impl Solution {
    pub fn minimum_perimeter(num: i64) -> i64 {
        let num = num.cast_unsigned();

        #[expect(clippy::cast_precision_loss, reason = "optimal")]
        let mut x = ((num / 4) as f64).cbrt() as u64;

        loop {
            x = (x * x * (x * 8 + 6) + num) / (x * (x * 12 + 12) + 2);

            let count = x * (x * (x * 4 + 6) + 2);

            if count <= num {
                if count < num {
                    x += 1;
                }

                break;
            }
        }

        (x * 8) as _
    }
}
