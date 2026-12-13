// @desc see:https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/description/

impl Solution {
    pub fn maximum_coins(mut coins: Vec<Vec<i32>>, k: i32) -> i64 {
        fn max_white_tiles(tiles: &[[i64; 3]], carpet_len: i64) -> i64 {
            let mut ans = 0i64;
            let mut cover = 0i64;
            let mut left = 0usize;
            for tile in tiles {
                let (tl, tr, c) = (tile[0], tile[1], tile[2]);
                cover += (tr - tl + 1) * c;
                let carpet_left = tr - carpet_len + 1;
                while tiles[left][1] < carpet_left {
                    cover -= (tiles[left][1] - tiles[left][0] + 1) * tiles[left][2];
                    left += 1;
                }
                let uncover = ((carpet_left - tiles[left][0]) * tiles[left][2]).max(0);
                ans = ans.max(cover - uncover);
            }
            ans
        }

        coins.sort_unstable_by_key(|a| a[0]);
        let mut tiles: Vec<[i64; 3]> = coins
            .iter()
            .map(|c| [c[0] as i64, c[1] as i64, c[2] as i64])
            .collect();
        let k = k as i64;
        let ans = max_white_tiles(&tiles, k);

        tiles.reverse();
        for t in &mut tiles {
            let (l, r) = (t[0], t[1]);
            t[0] = -r;
            t[1] = -l;
        }
        ans.max(max_white_tiles(&tiles, k))
    }
}
