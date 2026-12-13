// @desc see:https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/description/

impl Solution {
    pub fn count_coprime(mat: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mx = mat
            .iter()
            .flat_map(|row| row.iter())
            .copied()
            .max()
            .unwrap_or(0) as usize;
        if mx == 0 {
            return 0;
        }

        let mut divisors = vec![Vec::new(); mx + 1];
        for i in 1..=mx {
            let mut j = i;
            while j <= mx {
                divisors[j].push(i);
                j += i;
            }
        }

        let mut divisor_cnt = Vec::with_capacity(mat.len());
        for row in &mat {
            let row_max = row.iter().copied().max().unwrap_or(0) as usize;
            let mut cnt = vec![0i64; row_max + 1];
            for &x in row {
                for &d in &divisors[x as usize] {
                    cnt[d] += 1;
                }
            }
            divisor_cnt.push(cnt);
        }

        let mut cnt_gcd = vec![0i64; mx + 1];
        for i in (1..=mx).rev() {
            let mut res = 1i64;
            for cnt in &divisor_cnt {
                if i >= cnt.len() || cnt[i] == 0 {
                    res = 0;
                    break;
                }
                res = res * cnt[i] % MOD;
            }
            let mut j = i;
            while j <= mx {
                res = (res - cnt_gcd[j]) % MOD;
                j += i;
            }
            cnt_gcd[i] = res;
        }

        ((cnt_gcd[1] % MOD + MOD) % MOD) as i32
    }
}
