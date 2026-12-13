// @desc see:https://leetcode.com/problems/guess-the-word/description/

impl Solution {
    pub fn find_secret_word(mut words: Vec<String>, master: &Master) {
        let mut rng: u64 = 0x9e37_79b9_7f4a_7c15;
        let mut next_rand = || -> usize {
            rng ^= rng << 13;
            rng ^= rng >> 7;
            rng ^= rng << 17;
            rng as usize
        };

        for _ in 0..30 {
            if words.is_empty() {
                break;
            }
            let idx = next_rand() % words.len();
            let candidate = words[idx].clone();
            let matches = master.guess(candidate.clone());
            if matches == 6 {
                return;
            }
            let target = if matches == -1 { 0 } else { matches };
            words.retain(|w| Self::count_matches(w, &candidate) == target);
        }
    }

    fn count_matches(a: &str, b: &str) -> i32 {
        a.bytes()
            .zip(b.bytes())
            .filter(|(x, y)| x == y)
            .count() as i32
    }
}
