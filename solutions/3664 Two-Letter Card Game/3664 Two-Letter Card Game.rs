// @desc see:https://leetcode.com/problems/two-letter-card-game/description/

impl Solution {
    pub fn score(cards: Vec<String>, x: char) -> i32 {
        let xb = x as u8;
        let xi = (xb - b'a') as usize;
        let mut cnt1 = [0i32; 26];
        let mut cnt2 = [0i32; 26];
        for s in &cards {
            let b = s.as_bytes();
            if b[0] == xb {
                cnt1[(b[1] - b'a') as usize] += 1;
            } else if b[1] == xb {
                cnt2[(b[0] - b'a') as usize] += 1;
            }
        }

        let calc = |cnt: &[i32; 26]| -> (i32, i32) {
            let mut sum = 0;
            let mut mx = 0;
            for (i, &c) in cnt.iter().enumerate() {
                if i != xi {
                    sum += c;
                    mx = mx.max(c);
                }
            }
            let pairs = (sum / 2).min(sum - mx);
            (pairs, sum - pairs * 2)
        };

        let (pairs1, left1) = calc(&cnt1);
        let (pairs2, left2) = calc(&cnt2);
        let mut ans = pairs1 + pairs2;

        let mut cnt_xx = cnt1[xi];
        if cnt_xx > 0 {
            let mn = cnt_xx.min(left1 + left2);
            ans += mn;
            cnt_xx -= mn;
        }
        if cnt_xx > 0 {
            ans += (cnt_xx / 2).min(pairs1 + pairs2);
        }
        ans
    }
}
