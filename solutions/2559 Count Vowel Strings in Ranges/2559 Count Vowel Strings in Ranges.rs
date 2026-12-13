// @desc see:https://leetcode.com/problems/count-vowel-strings-in-ranges/description/

impl Solution {
    fn is_vowel(c: u8) -> bool {
        matches!(c, b'a' | b'e' | b'i' | b'o' | b'u')
    }

    pub fn vowel_strings(words: Vec<String>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut count = 0;

        let prefix_sums = words
            .into_iter()
            .map(|word| {
                count += u32::from(
                    word.as_bytes().first().copied().is_some_and(Self::is_vowel)
                        && word.as_bytes().last().copied().is_some_and(Self::is_vowel),
                );

                count
            })
            .collect::<Box<_>>();

        queries
            .into_iter()
            .map(|query| {
                let [left, right] = query.try_into().ok().unwrap();

                (prefix_sums[right.cast_unsigned() as usize]
                    - prefix_sums
                        .get((left.cast_unsigned() as usize).wrapping_sub(1))
                        .copied()
                        .unwrap_or(0)) as _
            })
            .collect()
    }
}
