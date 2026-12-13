// @desc see:https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/

impl Solution {
    pub fn max_walls(robots: Vec<i32>, distance: Vec<i32>, walls: Vec<i32>) -> i32 {
        let n = robots.len();
        if n == 0 {
            return 0;
        }
        let mut arr: Vec<(i64, i64)> = robots
            .into_iter()
            .zip(distance.into_iter())
            .map(|(x, d)| (x as i64, d as i64))
            .collect();
        arr.sort_unstable_by_key(|p| p.0);

        let mut walls: Vec<i64> = walls.into_iter().map(|w| w as i64).collect();
        walls.sort_unstable();

        let mut memo = vec![[-1i32; 2]; n];

        fn count_walls(walls: &[i64], lo: i64, hi: i64) -> i32 {
            if lo > hi {
                return 0;
            }
            let l = walls.partition_point(|&w| w < lo);
            let r = walls.partition_point(|&w| w <= hi);
            (r - l) as i32
        }

        fn dfs(
            i: isize,
            j: usize,
            arr: &[(i64, i64)],
            walls: &[i64],
            memo: &mut [[i32; 2]],
        ) -> i32 {
            if i < 0 {
                return 0;
            }
            let iu = i as usize;
            if memo[iu][j] >= 0 {
                return memo[iu][j];
            }

            let mut left = arr[iu].0 - arr[iu].1;
            if iu > 0 {
                left = left.max(arr[iu - 1].0 + 1);
            }
            let mut ans = dfs(i - 1, 0, arr, walls, memo) + count_walls(walls, left, arr[iu].0);

            let mut right = arr[iu].0 + arr[iu].1;
            if iu + 1 < arr.len() {
                if j == 0 {
                    right = right.min(arr[iu + 1].0 - arr[iu + 1].1 - 1);
                } else {
                    right = right.min(arr[iu + 1].0 - 1);
                }
            }
            ans = ans.max(dfs(i - 1, 1, arr, walls, memo) + count_walls(walls, arr[iu].0, right));

            memo[iu][j] = ans;
            ans
        }

        dfs(n as isize - 1, 1, &arr, &walls, &mut memo)
    }
}
