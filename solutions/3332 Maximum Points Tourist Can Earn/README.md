# [3332. 旅客可以得到的最多点数 (Maximum Points Tourist Can Earn)](https://leetcode.cn/problems/maximum-points-tourist-can-earn/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-tourist-can-earn/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-tourist-can-earn/description/) | 源码：[JavaScript](./3332%20Maximum%20Points%20Tourist%20Can%20Earn.js) · [Go](./3332%20Maximum%20Points%20Tourist%20Can%20Earn.go) · [Rust](./3332%20Maximum%20Points%20Tourist%20Can%20Earn.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>n</code> 和&nbsp;<code>k</code>&nbsp;，和两个二维整数数组&nbsp;<code>stayScore</code> 和&nbsp;<code>travelScore</code>&nbsp;。</p>

<p>一位旅客正在一个有 <code>n</code>&nbsp;座城市的国家旅游，每座城市都 <strong>直接</strong>&nbsp;与其他所有城市相连。这位游客会旅游 <strong>恰好</strong>&nbsp;<code>k</code>&nbsp;天（下标从 <strong>0</strong>&nbsp;开始），且旅客可以选择 <strong>任意</strong>&nbsp;城市作为起点。</p>

<p>每一天，这位旅客都有两个选择：</p>

<ul>
	<li><b>留在当前城市：</b>如果旅客在第 <code>i</code>&nbsp;天停留在前一天所在的城市&nbsp;<code>curr</code>&nbsp;，旅客会获得&nbsp;<code>stayScore[i][curr]</code>&nbsp;点数。</li>
	<li><b>前往另外一座城市：</b>如果旅客从城市&nbsp;<code>curr</code>&nbsp;前往城市&nbsp;<code>dest</code>&nbsp;，旅客会获得&nbsp;<code>travelScore[curr][dest]</code>&nbsp;点数。</li>
</ul>

<p>请你返回这位旅客可以获得的 <strong>最多</strong>&nbsp;点数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 2, k = 1, stayScore = [[2,3]], travelScore = [[0,2],[1,0]]</span></p>

<p><b>输出：</b>3</p>

<p><strong>解释：</strong></p>

<p>旅客从城市 1 出发并停留在城市 1 可以得到最多点数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, k = 2, stayScore = [[3,4,2],[2,1,2]], travelScore = [[0,2,1],[2,0,4],[3,2,0]]</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<p>旅客从城市 1 出发，第 0 天停留在城市 1 ，第 1 天前往城市 2 ，可以得到最多点数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 200</code></li>
	<li><code>1 &lt;= k &lt;= 200</code></li>
	<li><code>n == travelScore.length == travelScore[i].length == stayScore[i].length</code></li>
	<li><code>k == stayScore.length</code></li>
	<li><code>1 &lt;= stayScore[i][j] &lt;= 100</code></li>
	<li><code>0 &lt;= travelScore[i][j] &lt;= 100</code></li>
	<li><code>travelScore[i][i] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 共 $k$ 天、每天停在一城或迁往另一城，得分取停留分或旅途分。 $n,k \le 200$，状态数为 $O(nk)$，转移枚举来源城市即可。
>
> $f[i][j]$ 表示第 $i$ 天结束时在 $j$ 的最大得分。从 $h$ 留下则加 $\textit{stayScore}[i-1][j]$，从 $h$ 迁来则加 $\textit{travelScore}[h][j]$。
>
> 第 $0$ 天尚未行动，各城得分为 $0$。答案为 $f[k]$ 的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Over $k$ days we may stay or travel, scoring stay points or travel points. With $n,k \le 200$ the state space is $O(nk)$ and each transition enumerates the previous city.
>
> $f[i][j]$ is the best score after day $i$ in city $j$. Staying from $h=j$ adds $\textit{stayScore}[i-1][j]$; travelling from $h$ adds $\textit{travelScore}[h][j]$.
>
> Day $0$ has score $0$ in every city. The answer is the maximum of $f[k]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, k, stayScore, travelScore"]) --> A["定义 f[i][j] 为第 i 天结束在城市 j 最大得分，f[0] 全置 0"]
    A --> B["外层遍历天数 i = 1..k，内层枚举目标城 j = 0..n-1"]
    B --> C["停留转移：f[i - 1][j] + stayScore[i - 1][j]"]
    C --> D["迁徙转移：枚举起点 h 取 max(f[i - 1][h] + travelScore[h][j])"]
    D --> E["两类选择取大值更新 f[i][j]"]
    E --> B
    B --> Z(["返回第 k 天所有城市中的最大得分 max(f[k])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3332 Maximum Points Tourist Can Earn.js](./3332%20Maximum%20Points%20Tourist%20Can%20Earn.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-tourist-can-earn/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} stayScore
 * @param {number[][]} travelScore
 * @return {number}
 */
function maxScore(n, k, stayScore, travelScore) {
    const f = Array.from({
        length: k + 1
    }, ()=>Array(n).fill(-Infinity));
    f[0].fill(0);
    for(let i = 1; i <= k; ++i){
        for(let j = 0; j < n; ++j){
            for(let h = 0; h < n; ++h){
                f[i][j] = Math.max(f[i][j], f[i - 1][h] + (j == h ? stayScore[i - 1][j] : travelScore[h][j]));
            }
        }
    }
    return Math.max(...f[k]);
}
```

### Go

> 源码：[3332 Maximum Points Tourist Can Earn.go](./3332%20Maximum%20Points%20Tourist%20Can%20Earn.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-tourist-can-earn/description/

func maxScore(n int, k int, stayScore [][]int, travelScore [][]int) (ans int) {
	f := make([][]int, k+1)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = math.MinInt32
		}
	}
	for j := 0; j < n; j++ {
		f[0][j] = 0
	}
	for i := 1; i <= k; i++ {
		for j := 0; j < n; j++ {
			f[i][j] = f[i-1][j] + stayScore[i-1][j]
			for h := 0; h < n; h++ {
				if h != j {
					f[i][j] = max(f[i][j], f[i-1][h]+travelScore[h][j])
				}
			}
		}
	}
	for j := 0; j < n; j++ {
		ans = max(ans, f[k][j])
	}
	return
}
```

### Rust

> 源码：[3332 Maximum Points Tourist Can Earn.rs](./3332%20Maximum%20Points%20Tourist%20Can%20Earn.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-tourist-can-earn/description/

use std::mem;

impl Solution {
    fn cast_unsigned(x: Vec<Vec<i32>>) -> Vec<Vec<u32>> {
        x.into_iter()
            .map(|x| x.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>())
            .collect()
    }

    pub fn max_score(n: i32, k: i32, stay_score: Vec<Vec<i32>>, travel_score: Vec<Vec<i32>>) -> i32 {
        _ = k;

        let n = n.cast_unsigned() as usize;
        let stay_score = Self::cast_unsigned(stay_score);
        let travel_score = Self::cast_unsigned(travel_score);
        let mut buffer = vec![0; n * 2];
        let (mut cache, mut temp) = buffer.split_at_mut(n);

        for stay_scores in stay_score {
            for (i, target) in temp.iter_mut().enumerate() {
                *target = cache
                    .iter()
                    .zip(&travel_score)
                    .enumerate()
                    .map(|(j, (prev, travel_scores))| prev + (if j == i { &stay_scores } else { travel_scores })[i])
                    .fold(0, u32::max);
            }

            mem::swap(&mut cache, &mut temp);
        }

        cache.iter().copied().fold(0, u32::max).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3332](https://leetcode.cn/problems/maximum-points-tourist-can-earn/description/) · [LeetCode #3332](https://leetcode.com/problems/maximum-points-tourist-can-earn/description/)。
