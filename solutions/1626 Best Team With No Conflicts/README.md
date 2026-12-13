# [1626. 无矛盾的最佳球队 (Best Team With No Conflicts)](https://leetcode.cn/problems/best-team-with-no-conflicts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/best-team-with-no-conflicts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-team-with-no-conflicts/description/) | 源码：[JavaScript](./1626%20Best%20Team%20With%20No%20Conflicts.js) · [Go](./1626%20Best%20Team%20With%20No%20Conflicts.go) · [Rust](./1626%20Best%20Team%20With%20No%20Conflicts.rs)

## 题目描述

<p>假设你是球队的经理。对于即将到来的锦标赛，你想组合一支总体得分最高的球队。球队的得分是球队中所有球员的分数 <strong>总和</strong> 。</p>

<p>然而，球队中的矛盾会限制球员的发挥，所以必须选出一支 <strong>没有矛盾</strong> 的球队。如果一名年龄较小球员的分数 <strong>严格大于</strong> 一名年龄较大的球员，则存在矛盾。同龄球员之间不会发生矛盾。</p>

<p>给你两个列表 <code>scores</code> 和 <code>ages</code>，其中每组 <code>scores[i]</code> 和 <code>ages[i]</code> 表示第 <code>i</code> 名球员的分数和年龄。请你返回 <strong>所有可能的无矛盾球队中得分最高那支的分数</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>scores = [1,3,5,10,15], ages = [1,2,3,4,5]
<strong>输出：</strong>34
<strong>解释：</strong>你可以选中所有球员。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>scores = [4,5,6,5], ages = [2,1,2,1]
<strong>输出：</strong>16
<strong>解释：</strong>最佳的选择是后 3 名球员。注意，你可以选中多个同龄球员。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>scores = [1,2,3,5], ages = [8,9,10,1]
<strong>输出：</strong>6
<strong>解释：</strong>最佳的选择是前 3 名球员。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= scores.length, ages.length &lt;= 1000</code></li>
	<li><code>scores.length == ages.length</code></li>
	<li><code>1 &lt;= scores[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= ages[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 动态规划

> **思考**
>
> 冲突由「更年长反而得分更低」引起。若先按得分升序、得分相同再按年龄升序，则只需保证所选序列年龄不降，即可无冲突。
>
> $n \le 1000$，以某人收队的最大得分可用 $O(n^2)$ 的 LIS 式转移：枚举更早且年龄不超过自己的队员，取其 $f[j]$ 再加自身得分。
>
> 答案为所有 $f[i]$ 的最大值。

我们可以将球员按照分数从小到大排序，如果分数相同，则按照年龄从小到大排序。

接下来，使用动态规划求解。

我们定义 $f[i]$ 表示以排序后的第 $i$ 个球员作为最后一个球员的最大得分，那么答案就是 $\max_{0 \leq i < n} f[i]$。

对于 $f[i]$，我们可以枚举 $0 \leq j \lt i$，如果第 $i$ 个球员的年龄大于等于第 $j$ 个球员的年龄，则 $f[i]$ 可以从 $f[j]$ 转移而来，转移方程为 $f[i] = \max(f[i], f[j])$。然后我们将第 $i$ 个球员的分数加到 $f[i]$ 中，即 $f[i] += \textit{scores}[i]$。

最后，我们返回 $\max_{0 \leq i < n} f[i]$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为球员的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A conflict is an older player with a strictly lower score. Sorting by score, then age, reduces the constraint to a nondecreasing age subsequence.
>
> With $n \le 1000$, the best score ending at a player is an $O(n^2)$ LIS-style DP: take the best $f[j]$ among earlier players who are no older, then add the current score.
>
> The answer is the maximum $f[i]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 scores 与 ages"]) --> A["打包队员并按年龄升序(同龄按分数升序)排列"]
    A --> B["初始化 DP 数组 f[i] = score[i]"]
    B --> C["枚举当前队员 i 与前面队员 j 小于 i"]
    C --> D{"score[j] ≤ score[i]?"}
    D -->|"是"| E["转移 f[i] = max(f[i], f[j] + score[i])"]
    D -->|"否"| F["跳过冲突队员 j"]
    E --> G{"所有队员枚举结束?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["返回 max(f)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1626 Best Team With No Conflicts.js](./1626%20Best%20Team%20With%20No%20Conflicts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-team-with-no-conflicts/description/
 */

/**
 * @param {number[]} scores
 * @param {number[]} ages
 * @return {number}
 */
var bestTeamScore = function (scores, ages) {
    const arr = ages.map((age, i) => [age, scores[i]]);
    arr.sort((a, b) => (a[0] == b[0] ? a[1] - b[1] : a[0] - b[0]));
    const n = arr.length;
    const f = new Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < i; ++j) {
            if (arr[i][1] >= arr[j][1]) {
                f[i] = Math.max(f[i], f[j]);
            }
        }
        f[i] += arr[i][1];
    }
    return Math.max(...f);
};
```

### Go

> 源码：[1626 Best Team With No Conflicts.go](./1626%20Best%20Team%20With%20No%20Conflicts.go)

```go
// @desc see:https://leetcode.com/problems/best-team-with-no-conflicts/description/

func bestTeamScore(scores []int, ages []int) int {
	n := len(ages)
	arr := make([][2]int, n)
	for i := range ages {
		arr[i] = [2]int{scores[i], ages[i]}
	}
	sort.Slice(arr, func(i, j int) bool {
		a, b := arr[i], arr[j]
		return a[0] < b[0] || a[0] == b[0] && a[1] < b[1]
	})
	f := make([]int, n)
	for i := range arr {
		for j := 0; j < i; j++ {
			if arr[i][1] >= arr[j][1] {
				f[i] = max(f[i], f[j])
			}
		}
		f[i] += arr[i][0]
	}
	return slices.Max(f)
}
```

### Rust

> 源码：[1626 Best Team With No Conflicts.rs](./1626%20Best%20Team%20With%20No%20Conflicts.rs)

```rust
// @desc see:https://leetcode.com/problems/best-team-with-no-conflicts/description/

impl Solution {
    pub fn best_team_score(scores: Vec<i32>, ages: Vec<i32>) -> i32 {
        let mut players = scores
            .iter()
            .zip(&ages)
            .map(|(&score, &age)| (age.cast_unsigned(), score.cast_unsigned()))
            .collect::<Box<_>>();

        players.sort_unstable();

        drop(ages);

        let mut cache = scores; // Reuse already allocated memory.
        let mut result = 0;

        for (i, &(age, score)) in players.iter().enumerate() {
            let (target, left_cache) = cache[..=i].split_last_mut().unwrap();

            let total_score = left_cache
                .iter()
                .zip(&*players)
                .filter(|&(_, &(left_age, left_score))| left_age == age || left_score <= score)
                .map(|(&left_total_score, _)| left_total_score.cast_unsigned())
                .max()
                .map_or(score, |left_score| left_score + score);

            *target = total_score as _;

            result = result.max(total_score);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1626](https://leetcode.cn/problems/best-team-with-no-conflicts/description/) · [LeetCode #1626](https://leetcode.com/problems/best-team-with-no-conflicts/description/)。
