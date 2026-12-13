// @desc see:https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/description/

impl Solution {
    pub fn remove_digit(number: String, digit: char) -> String {
        let digit = digit as u8;
        let mut iter = number.bytes().enumerate();
        let mut remove = 0;

        'outer: while let Some((mut i, mut left)) = iter.next() {
            while left == digit {
                remove = i;

                if let Some((j, right)) = iter.next() {
                    if left < right {
                        break 'outer;
                    }

                    i = j;
                    left = right;
                } else {
                    break 'outer;
                }
            }
        }

        let mut number = number;

        number.remove(remove);

        number
    }
}
