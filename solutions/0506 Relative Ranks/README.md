# [506. 相对名次 (Relative Ranks)](https://leetcode.cn/problems/relative-ranks/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/relative-ranks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/relative-ranks/description/) | 源码：[JavaScript](./506%20Relative%20Ranks.js) · [Go](./506%20Relative%20Ranks.go) · [Rust](./506%20Relative%20Ranks.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>score</code> ，其中 <code>score[i]</code> 是第 <code>i</code> 位运动员在比赛中的得分。所有得分都 <strong>互不相同</strong> 。</p>

<p>运动员将根据得分 <strong>决定名次</strong> ，其中名次第 <code>1</code> 的运动员得分最高，名次第 <code>2</code> 的运动员得分第 <code>2</code> 高，依此类推。运动员的名次决定了他们的获奖情况：</p>

<ul>
	<li>名次第 <code>1</code> 的运动员获金牌 <code>"Gold Medal"</code> 。</li>
	<li>名次第 <code>2</code> 的运动员获银牌 <code>"Silver Medal"</code> 。</li>
	<li>名次第 <code>3</code> 的运动员获铜牌 <code>"Bronze Medal"</code> 。</li>
	<li>从名次第 <code>4</code> 到第 <code>n</code> 的运动员，只能获得他们的名次编号（即，名次第 <code>x</code> 的运动员获得编号 <code>"x"</code>）。</li>
</ul>

<p>使用长度为 <code>n</code> 的数组 <code>answer</code> 返回获奖，其中 <code>answer[i]</code> 是第 <code>i</code> 位运动员的获奖情况。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>score = [5,4,3,2,1]
<strong>输出：</strong>["Gold Medal","Silver Medal","Bronze Medal","4","5"]
<strong>解释：</strong>名次为 [1<sup>st</sup>, 2<sup>nd</sup>, 3<sup>rd</sup>, 4<sup>th</sup>, 5<sup>th</sup>] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>score = [10,3,8,9,4]
<strong>输出：</strong>["Gold Medal","5","Bronze Medal","Silver Medal","4"]
<strong>解释：</strong>名次为 [1<sup>st</sup>, 5<sup>th</sup>, 3<sup>rd</sup>, 2<sup>nd</sup>, 4<sup>th</sup>] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == score.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= score[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>score</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 名次由分数从高到低决定，前三名要换成奖牌字符串。直接对分数排序会丢失下标，无法写回原顺序。
>
> 为此对下标按分数降序排序，再按排名填入对应位置：前三名用固定奖牌，其余写成名次数字。一次排序即可同时得到名次与原下标。

我们使用一个数组 $\textit{idx}$ 存储 $0$ 到 $n-1$ 的下标，然后对 $\textit{idx}$ 进行排序，排序规则为：按照 $\textit{score}$ 的值从大到小排序。

然后我们定义一个数组 $\textit{top3} = [\text{Gold Medal}, \text{Silver Medal}, \text{Bronze Medal}]$，遍历 $\textit{idx}$，对于每个下标 $j$，如果 $j$ 小于 $3$，则 $\textit{ans}[j]$ 为 $\textit{top3}[j]$，否则为 $j+1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{score}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Ranks follow scores from high to low, with the top three shown as medals. Sorting the scores themselves drops the original indices.
>
> Sort the indices by descending score, then write medals for the first three places and numeric ranks for the rest. One sort recovers both rank and position.

We use an array $\textit{idx}$ to store the indices from $0$ to $n-1$, then sort $\textit{idx}$ based on the values in $\textit{score}$ in descending order.

Next, we define an array $\textit{top3} = [\text{Gold Medal}, \text{Silver Medal}, \text{Bronze Medal}]$. We traverse $\textit{idx}$, and for each index $j$, if $j$ is less than $3$, then $\textit{ans}[j]$ is $\textit{top3}[j]$; otherwise, it is $j+1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{score}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入得分数组 score"]) --> A["生成下标数组 idx = [0..n-1]"]
    A --> B["按 score[idx] 降序排序下标数组"]
    B --> C["遍历排序后的排名 rank 与原下标 idx"]
    C --> D{"rank 小于 3?"}
    D -->|"是"| E["填入对应奖牌 Gold / Silver / Bronze Medal"]
    D -->|"否"| F["填入名次字符串 rank + 1"]
    E --> Z(["写回完毕返回结果数组"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[506 Relative Ranks.js](./506%20Relative%20Ranks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/relative-ranks/description/
 */

/**
 * @param {number[]} score
 * @return {string[]}
 */
var findRelativeRanks = function (score) {
  const medals = ['Gold Medal', 'Silver Medal', 'Bronze Medal'], result = new Array(score.length);
  score.map((s, i) => i).sort((a, b) => score[b] - score[a]).forEach((idx, rank) => {
    result[idx] = rank < 3 ? medals[rank] : String(rank + 1);
  });
  return result;
};
```

### Go

> 源码：[506 Relative Ranks.go](./506%20Relative%20Ranks.go)

```go
// @desc see:https://leetcode.com/problems/relative-ranks/description/

func findRelativeRanks(score []int) []string {
	n := len(score)
	idx := make([][]int, n)
	for i := 0; i < n; i++ {
		idx[i] = []int{score[i], i}
	}
	sort.Slice(idx, func(i1, i2 int) bool {
		return idx[i1][0] > idx[i2][0]
	})
	ans := make([]string, n)
	top3 := []string{"Gold Medal", "Silver Medal", "Bronze Medal"}
	for i := 0; i < n; i++ {
		if i < 3 {
			ans[idx[i][1]] = top3[i]
		} else {
			ans[idx[i][1]] = strconv.Itoa(i + 1)
		}
	}
	return ans
}
```

### Rust

> 源码：[506 Relative Ranks.rs](./506%20Relative%20Ranks.rs)

```rust
// @desc see:https://leetcode.com/problems/relative-ranks/description/

use std::cmp::Reverse;

impl Solution {
    pub fn find_relative_ranks(score: Vec<i32>) -> Vec<String> {
        let mut indices = (0..score.len()).collect::<Vec<_>>();

        indices.sort_unstable_by_key(|&i| Reverse(score[i]));

        let mut result = vec![String::new(); score.len()];

        for (rank, index) in (1..).zip(indices) {
            match rank {
                1 => result[index].push_str("Gold Medal"),
                2 => result[index].push_str("Silver Medal"),
                3 => result[index].push_str("Bronze Medal"),
                _ => result[index] = rank.to_string(),
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #506](https://leetcode.cn/problems/relative-ranks/description/) · [LeetCode #506](https://leetcode.com/problems/relative-ranks/description/)。
