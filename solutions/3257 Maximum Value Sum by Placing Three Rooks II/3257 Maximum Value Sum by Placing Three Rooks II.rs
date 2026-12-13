// @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/

impl Solution {
    pub fn maximum_value_sum(board: Vec<Vec<i32>>) -> i64 {
        let m = board.len();
        let n = board[0].len();
        let mut col_top: Vec<Vec<(i64, usize, usize)>> = vec![Vec::with_capacity(4); n];

        for (i, row) in board.iter().enumerate() {
            let mut top3 = [(i64::MIN, usize::MAX); 3];
            for (j, &val) in row.iter().enumerate() {
                let v = val as i64;
                if v >= top3[0].0 {
                    top3[2] = top3[1];
                    top3[1] = top3[0];
                    top3[0] = (v, j);
                } else if v >= top3[1].0 {
                    top3[2] = top3[1];
                    top3[1] = (v, j);
                } else if v > top3[2].0 {
                    top3[2] = (v, j);
                }
            }
            for &(v, c) in &top3 {
                let arr = &mut col_top[c];
                arr.push((v, i, c));
                let mut p = arr.len() - 1;
                while p > 0 && arr[p].0 > arr[p - 1].0 {
                    arr.swap(p, p - 1);
                    p -= 1;
                }
                if arr.len() > 3 {
                    arr.pop();
                }
            }
        }

        let mut all: Vec<(i64, usize, usize)> = Vec::with_capacity(3 * m.min(n));
        for arr in col_top {
            all.extend(arr);
        }
        all.sort_unstable_by(|a, b| b.0.cmp(&a.0));
        let lim = all.len().min(11);

        let mut ans = i64::MIN;
        for a in 0..lim {
            let (va, ra, ca) = all[a];
            for b in (a + 1)..lim {
                let (vb, rb, cb) = all[b];
                if ra == rb || ca == cb {
                    continue;
                }
                for c in (b + 1)..lim {
                    let (vc, rc, cc) = all[c];
                    if rc == ra || rc == rb || cc == ca || cc == cb {
                        continue;
                    }
                    ans = ans.max(va + vb + vc);
                }
            }
        }
        ans
    }
}
