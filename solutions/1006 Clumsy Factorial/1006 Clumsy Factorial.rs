// @desc see:https://leetcode.com/problems/clumsy-factorial/description/

impl Solution {
    pub fn clumsy(n: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut result = n;

        n -= 1;

        if n != 0 {
            result *= n;
            n -= 1;

            if let Some(new_result) = result.checked_div(n) {
                result = new_result;
                n -= 1;

                while n != 0 {
                    result += n;

                    n -= 1;

                    if n == 0 {
                        break;
                    }

                    let mut value = n;

                    n -= 1;

                    if n == 0 {
                        result -= value;

                        break;
                    }

                    value *= n;

                    n -= 1;

                    if n == 0 {
                        result -= value;

                        break;
                    }

                    value /= n;
                    result -= value;

                    n -= 1;
                }
            }
        }

        result as _
    }
}
