# [3413. 收集连续 K 个袋子可以获得的最多硬币数量 (Maximum Coins From K Consecutive Bags)](https://leetcode.cn/problems/maximum-coins-from-k-consecutive-bags/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`前缀和`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-coins-from-k-consecutive-bags/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/description/) | 源码：[JavaScript](./3413%20Maximum%20Coins%20From%20K%20Consecutive%20Bags.js) · [Go](./3413%20Maximum%20Coins%20From%20K%20Consecutive%20Bags.go) · [Rust](./3413%20Maximum%20Coins%20From%20K%20Consecutive%20Bags.rs)

## 题目描述

<p>在一条数轴上有无限多个袋子，每个坐标对应一个袋子。其中一些袋子里装有硬币。</p>

<p>给你一个二维数组 <code>coins</code>，其中 <code>coins[i] = [l<sub>i</sub>, r<sub>i</sub>, c<sub>i</sub>]</code> 表示从坐标 <code>l<sub>i</sub></code> 到 <code>r<sub>i</sub></code> 的每个袋子中都有 <code>c<sub>i</sub></code> 枚硬币。</p>

<p>数组 <code>coins</code> 中的区间互不重叠。</p>

<p>另给你一个整数 <code>k</code>。</p>

<p>返回通过收集连续 <code>k</code> 个袋子可以获得的&nbsp;<strong>最多&nbsp;</strong>硬币数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coins = [[8,10,1],[1,3,2],[5,6,4]], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>选择坐标为 <code>[3, 4, 5, 6]</code> 的袋子可以获得最多硬币：<code>2 + 0 + 4 + 4 = 10</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coins = [[1,10,3]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>选择坐标为 <code>[1, 2]</code> 的袋子可以获得最多硬币：<code>3 + 3 = 6</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= coins.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li><code>coins[i] == [l<sub>i</sub>, r<sub>i</sub>, c<sub>i</sub>]</code></li>
	<li><code>1 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= c<sub>i</sub> &lt;= 1000</code></li>
	<li>给定的区间互不重叠。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 袋子编号可达 $10^9$，不能按袋展开； $k$ 也很大。硬币以互不重叠的区间 $[l_i,r_i]$ 给出，每袋 $c_i$ 枚，需要一段长为 $k$ 的连续袋子上的硬币和最大。
>
> 最优窗口的左端或右端一定贴在某个区间端点上，否则窗口可以平移而不减。将区间排序后，问题化为在这些段上滑动定长窗口。
>
> 用前缀和表示「从某一起点向右取满 $k$ 袋」的收益，分别考虑窗口左端对齐 $l_i$ 与右端对齐 $r_i$ 两种卡点，取最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Bag indices reach $10^9$ and $k$ is large, so we cannot expand bags one by one. Coins come as disjoint segments $[l_i,r_i]$ with $c_i$ each, and we want the maximum sum over any $k$ consecutive bags.
>
> An optimal window can be shifted until its left or right end touches a segment endpoint. After sorting segments, the problem is a fixed-length window over those pieces.
>
> Prefix sums evaluate the profit of taking $k$ bags from a given start. We try windows that snap to some $l_i$ on the left or some $r_i$ on the right, and keep the maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 coins 与窗口长 k"]) --> A["将所有金币区间按左端升序排列"]
    A --> B["双指针滑动窗口：固定窗口左端对齐各区间起点"]
    B --> C["累加整段与边缘重叠袋子数更新最大收益"]
    C --> D["对称滑动窗口：固定窗口右端对齐各区间终点"]
    D --> E["同样计算覆盖金币数并更新最优解"]
    E --> Z(["返回两种对齐方式下的最大金币数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3413 Maximum Coins From K Consecutive Bags.js](./3413%20Maximum%20Coins%20From%20K%20Consecutive%20Bags.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/description/
 */

/**
 * @param {number[][]} coins
 * @param {number} k
 * @return {number}
 */
var maximumCoins = function(coins, k) {
    const arr = coins.map(([l, r, c]) => [l, r, c]);
    arr.sort((a, b) => a[0] - b[0]);

    const maxAmount = () => {
        let result = 0;
        let curr = 0;
        let left = 0;
        for (let right = 0; right < arr.length; right++) {
            curr += (arr[right][1] - arr[right][0] + 1) * arr[right][2];
            while (arr[right][1] - arr[left][1] + 1 > k) {
                curr -= (arr[left][1] - arr[left][0] + 1) * arr[left][2];
                left++;
            }
            const excess = arr[right][1] - arr[left][0] + 1 - k;
            const cand = curr - (excess > 0 ? excess * arr[left][2] : 0);
            if (cand > result) result = cand;
        }
        return result;
    };

    let result = maxAmount();
    arr.reverse();
    for (let i = 0; i < arr.length; i++) {
        const l = arr[i][0];
        const r = arr[i][1];
        arr[i][0] = -r;
        arr[i][1] = -l;
    }
    const rev = maxAmount();
    return rev > result ? rev : result;
};
```

### Go

> 源码：[3413 Maximum Coins From K Consecutive Bags.go](./3413%20Maximum%20Coins%20From%20K%20Consecutive%20Bags.go)

```go
// @desc see:https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/description/

import "slices"
// 2271. 毯子覆盖的最多白色砖块数
func maximumWhiteTiles(tiles [][]int, carpetLen int) (ans int) {
	cover, left := 0, 0
	for _, tile := range tiles {
		tl, tr, c := tile[0], tile[1], tile[2]
		cover += (tr - tl + 1) * c
		carpetLeft := tr - carpetLen + 1
		for tiles[left][1] < carpetLeft {
			cover -= (tiles[left][1] - tiles[left][0] + 1) * tiles[left][2]
			left++
		}
		uncover := max((carpetLeft-tiles[left][0])*tiles[left][2], 0)
		ans = max(ans, cover-uncover)
	}
	return
}

func maximumCoins(coins [][]int, k int) int64 {
	slices.SortFunc(coins, func(a, b []int) int { return a[0] - b[0] })
	ans := maximumWhiteTiles(coins, k)

	slices.Reverse(coins)
	for _, t := range coins {
		t[0], t[1] = -t[1], -t[0]
	}
	return int64(max(ans, maximumWhiteTiles(coins, k)))
}
```

### Rust

> 源码：[3413 Maximum Coins From K Consecutive Bags.rs](./3413%20Maximum%20Coins%20From%20K%20Consecutive%20Bags.rs)

```rust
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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3413](https://leetcode.cn/problems/maximum-coins-from-k-consecutive-bags/description/) · [LeetCode #3413](https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/description/)。
