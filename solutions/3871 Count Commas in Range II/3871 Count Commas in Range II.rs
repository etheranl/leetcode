// @desc see:https://leetcode.com/problems/count-commas-in-range-ii/description/

impl Solution {
    pub fn count_commas(n: i64) -> i64 {
        let n = n.cast_unsigned();
        let mut result = 0;

        'b_0: {
            'b_1: {
                'b_2: {
                    'b_3: {
                        'b_4: {
                            match n {
                                0..1_000 => break 'b_0,
                                1_000..1_000_000 => break 'b_1,
                                1_000_000..1_000_000_000 => break 'b_2,
                                1_000_000_000..1_000_000_000_000 => break 'b_3,
                                1_000_000_000_000..1_000_000_000_000_000 => break 'b_4,
                                _ => {}
                            }

                            result += n - 999_999_999_999_999;
                        }

                        result += n - 999_999_999_999;
                    }

                    result += n - 999_999_999;
                }

                result += n - 999_999;
            }

            result += n - 999;
        }

        result.cast_signed()
    }
}
