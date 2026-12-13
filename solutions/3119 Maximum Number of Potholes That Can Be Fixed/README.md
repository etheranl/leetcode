# [3119. 最大数量的可修复坑洼 (Maximum Number of Potholes That Can Be Fixed) 🔒](https://leetcode.cn/problems/maximum-number-of-potholes-that-can-be-fixed/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-potholes-that-can-be-fixed/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/description/) | 源码：[JavaScript](./3119%20Maximum%20Number%20of%20Potholes%20That%20Can%20Be%20Fixed.js) · [Go](./3119%20Maximum%20Number%20of%20Potholes%20That%20Can%20Be%20Fixed.go) · [Rust](./3119%20Maximum%20Number%20of%20Potholes%20That%20Can%20Be%20Fixed.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>road</code>，只包含字符&nbsp;<code>"x"</code>&nbsp;和&nbsp;<code>"."</code>，其中每个&nbsp;<code>"x"</code>&nbsp;代表一个坑洼，每个&nbsp;<code>"."</code>&nbsp;代表一个平滑的道路，以及一个整数&nbsp;<code>budget</code>。</p>

<p>在一次修复操作中，您可以以 <code>n + 1</code> 的价格修复 <code>n</code> 个连续坑洼。</p>

<p>返回可以修复的坑洼的 <strong>最大</strong> 数量，以便所有修复的价格总和 <strong>不会超过</strong> 给定的预算&nbsp;<code>budget</code>。</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">road = "..", budget = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>没有坑洼需要修复。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">road = "..xxxxx", budget = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p>我们修复了前三个坑洼（它们是连续的）。任务所需的预算为&nbsp;<code>3 + 1 = 4</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">road = "x.x.xxx...x", budget = 14</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>我们可以修复所有的坑洼。总花费为&nbsp;<code>(1 + 1) + (1 + 1) + (3 + 1) + (1 + 1) = 10</code>&nbsp;在我们的预算 14&nbsp;之内。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= road.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= budget &lt;= 10<sup>5</sup> + 1</code></li>
	<li><code>road</code>&nbsp;只包含字符&nbsp;<code>'.'</code>&nbsp;和&nbsp;<code>'x'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 贪心

> **思考**
>
> 连续 $k$ 个坑的修补代价为 $k+1$，预算有限。若把每段坑独立枚举修多长，段数多时组合爆炸。
>
> 同样预算下优先修更长的段能固定更多坑：长度为 $k$ 的段修完后，余下未修部分等价于若干长度为 $k-1$ 的段。
>
> 为此先统计各长度的段数 $\textit{cnt}[k]$，从大到小取 $t=\min(\textit{budget}/(k+1),\textit{cnt}[k])$ 计入答案，剩余段并入 $\textit{cnt}[k-1]$。预算耗尽即停。

我们首先统计出每个连续的坑洼的数量，记录在数组 $\textit{cnt}$ 中，即 $\textit{cnt}[k]$ 表示有 $\textit{cnt}[k]$ 个长度为 $k$ 的连续坑洼。

由于我们要尽可能多地修补坑洼，而对于长度为 $k$ 的连续坑洼，我们需要花费 $k + 1$ 的代价，应该优先修补长度较长的坑洼，这样可以使得代价最小。

因此，我们从最长的坑洼开始修补，对于长度为 $k$ 的坑洼，我们最多可以修补的个数为 $t = \min(\textit{budget} / (k + 1), \textit{cnt}[k])$，我们将修补的个数乘以长度 $k$ 加到答案中，然后更新剩余的预算。对于长度为 $k$ 的其余 $\textit{cnt}[k] - t$ 个坑洼，我们将它们合并到长度为 $k - 1$ 的坑洼中。继续这个过程，直到遍历完所有的坑洼。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{road}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting + Greedy

> **Thinking**
>
> A run of $k$ potholes costs $k+1$ to fix and the budget is limited. Choosing a repair length for every run independently explodes with the number of runs.
>
> Longer runs yield more fixed holes per unit leftover. After fixing as many length-$k$ runs as the budget allows, unused runs become length $k-1$ runs.
>
> Count runs by length, then from large $k$ downward take $t=\min(\textit{budget}/(k+1),\textit{cnt}[k])$, add $t\cdot k$ to the answer, and fold the rest into $\textit{cnt}[k-1]$ until the budget is gone.

First, we count the number of each continuous pothole, recorded in the array $\textit{cnt}$, i.e., $\textit{cnt}[k]$ represents there are $\textit{cnt}[k]$ continuous potholes of length $k$.

Since we want to repair as many potholes as possible, and for a continuous pothole of length $k$, we need to spend a cost of $k + 1$, we should prioritize repairing longer potholes to minimize the cost.

Therefore, we start repairing from the longest pothole. For a pothole of length $k$, the maximum number we can repair is $t = \min(\textit{budget} / (k + 1), \textit{cnt}[k])$. We add the number of repairs multiplied by the length $k$ to the answer, then update the remaining budget. For the remaining $\textit{cnt}[k] - t$ potholes of length $k$, we merge them into the potholes of length $k - 1$. Continue this process until all potholes are traversed.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{road}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入道路串 road 与预算 budget"]) --> A["统计各连续坑洼长度 k 的出现次数 cnt[k]"]
    A --> B["从最大长度 k 倒序贪心分配预算"]
    B --> C["计算最多可整修段数 t = min(budget/(k+1), cnt[k])"]
    C --> D["答案累加 t*k, 预算扣除 t*(k+1)"]
    D --> E["余下未修段缩短 1 位并入 cnt[k-1]"]
    E --> Z(["预算归零或枚举结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3119 Maximum Number of Potholes That Can Be Fixed.js](./3119%20Maximum%20Number%20of%20Potholes%20That%20Can%20Be%20Fixed.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/description/
 */

function maxPotholes(road, budget) {
    road += '.';
    const n = road.length;
    const cnt = Array(n).fill(0);
    let k = 0;
    for (const c of road){
        if (c === 'x') {
            ++k;
        } else if (k) {
            ++cnt[k];
            k = 0;
        }
    }
    let ans = 0;
    for(k = n - 1; k && budget; --k){
        const t = Math.min(Math.floor(budget / (k + 1)), cnt[k]);
        ans += t * k;
        budget -= t * (k + 1);
        cnt[k - 1] += cnt[k] - t;
    }
    return ans;
}
```

### Go

> 源码：[3119 Maximum Number of Potholes That Can Be Fixed.go](./3119%20Maximum%20Number%20of%20Potholes%20That%20Can%20Be%20Fixed.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/description/

func maxPotholes(road string, budget int) (ans int) {
	road += "."
	n := len(road)
	cnt := make([]int, n)
	k := 0
	for _, c := range road {
		if c == 'x' {
			k++
		} else if k > 0 {
			cnt[k]++
			k = 0
		}
	}
	for k = n - 1; k > 0 && budget > 0; k-- {
		t := min(budget/(k+1), cnt[k])
		ans += t * k
		budget -= t * (k + 1)
		cnt[k-1] += cnt[k] - t
	}
	return
}
```

### Rust

> 源码：[3119 Maximum Number of Potholes That Can Be Fixed.rs](./3119%20Maximum%20Number%20of%20Potholes%20That%20Can%20Be%20Fixed.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/description/

impl Solution {
    pub fn max_potholes(road: String, budget: i32) -> i32 {
        let mut cs: Vec<char> = road.chars().collect();
        cs.push('.');
        let n = cs.len();
        let mut cnt: Vec<i32> = vec![0; n];
        let mut k = 0;

        for c in cs.iter() {
            if *c == 'x' {
                k += 1;
            } else if k > 0 {
                cnt[k] += 1;
                k = 0;
            }
        }

        let mut ans = 0;
        let mut budget = budget;

        for k in (1..n).rev() {
            if budget == 0 {
                break;
            }
            let t = std::cmp::min(budget / ((k as i32) + 1), cnt[k]);
            ans += t * (k as i32);
            budget -= t * ((k as i32) + 1);
            cnt[k - 1] += cnt[k] - t;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3119](https://leetcode.cn/problems/maximum-number-of-potholes-that-can-be-fixed/description/) · [LeetCode #3119](https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/description/)。
