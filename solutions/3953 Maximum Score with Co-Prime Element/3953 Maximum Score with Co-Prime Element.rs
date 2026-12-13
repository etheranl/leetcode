// @desc see:https://leetcode.com/problems/maximum-score-with-co-prime-element/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>, max_val: i32) -> i32 {
        let mut mx = max_val as usize;
        for &x in &nums {
            mx = mx.max(x as usize);
        }

        let mut spf = vec![0usize; mx + 1];
        let mut primes = Vec::new();
        for i in 2..=mx {
            if spf[i] == 0 {
                spf[i] = i;
                primes.push(i);
            }
            for &p in &primes {
                if i * p > mx || p > spf[i] {
                    break;
                }
                spf[i * p] = p;
            }
        }

        let mut mu = vec![0i32; mx + 1];
        mu[1] = 1;
        for i in 2..=mx {
            let p = spf[i];
            let prev = i / p;
            mu[i] = if spf[prev] == p { 0 } else { -mu[prev] };
        }

        let mut cnt = vec![0i32; mx + 1];
        for &x in &nums {
            cnt[x as usize] += 1;
        }

        let mut multiple_cnt = vec![0i32; mx + 1];
        for i in 1..=mx {
            let mut sum = 0;
            for j in (i..=mx).step_by(i) {
                sum += cnt[j];
            }
            multiple_cnt[i] = sum;
        }

        let mut coprime_cnt = vec![0i32; mx + 1];
        for i in 1..=mx {
            let w = mu[i] * multiple_cnt[i];
            if w == 0 {
                continue;
            }
            for j in (i..=mx).step_by(i) {
                coprime_cnt[j] += w;
            }
        }

        let n = nums.len() as i32;
        let mut result = 0;
        for i in 1..=mx {
            let c = n - coprime_cnt[i];
            if cnt[i] > 0 {
                let score = i as i32 - if i != 1 { c - 1 } else { 0 };
                result = result.max(score);
            } else if i <= max_val as usize {
                let score = i as i32 - c.max(1);
                result = result.max(score);
            }
        }
        result
    }
}
