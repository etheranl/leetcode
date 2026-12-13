# [3075. 幸福值最大化的选择方案 (Maximize Happiness of Selected Children)](https://leetcode.cn/problems/maximize-happiness-of-selected-children/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-happiness-of-selected-children/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-happiness-of-selected-children/description/) | 源码：[JavaScript](./3075%20Maximize%20Happiness%20of%20Selected%20Children.js) · [Go](./3075%20Maximize%20Happiness%20of%20Selected%20Children.go) · [Rust](./3075%20Maximize%20Happiness%20of%20Selected%20Children.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>happiness</code> ，以及一个<strong> 正整数 </strong><code>k</code> 。</p>

<p><code>n</code> 个孩子站成一队，其中第 <code>i</code> 个孩子的 <strong>幸福值</strong> 是<strong> </strong><code>happiness[i]</code> 。你计划组织 <code>k</code> 轮筛选从这 <code>n</code> 个孩子中选出 <code>k</code> 个孩子。</p>

<p>在每一轮选择一个孩子时，所有<strong> 尚未 </strong>被选中的孩子的 <strong>幸福值 </strong>将减少 <code>1</code> 。注意，幸福值<strong> 不能 </strong>变成负数，且只有在它是正数的情况下才会减少。</p>

<p>选择 <code>k</code> 个孩子，并使你选中的孩子幸福值之和最大，返回你能够得到的<strong> </strong><strong>最大值</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>happiness = [1,2,3], k = 2
<strong>输出：</strong>4
<strong>解释：</strong>按以下方式选择 2 个孩子：
- 选择幸福值为 3 的孩子。剩余孩子的幸福值变为 [0,1] 。
- 选择幸福值为 1 的孩子。剩余孩子的幸福值变为 [0] 。注意幸福值不能小于 0 。
所选孩子的幸福值之和为 3 + 1 = 4 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>happiness = [1,1,1,1], k = 2
<strong>输出：</strong>1
<strong>解释：</strong>按以下方式选择 2 个孩子：
- 选择幸福值为 1 的任意一个孩子。剩余孩子的幸福值变为 [0,0,0] 。
- 选择幸福值为 0 的孩子。剩余孩子的幸福值变为 [0,0] 。
所选孩子的幸福值之和为 1 + 0 = 1 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>happiness = [2,3,4,5], k = 1
<strong>输出：</strong>5
<strong>解释：</strong>按以下方式选择 1 个孩子：
- 选择幸福值为 5 的孩子。剩余孩子的幸福值变为 [1,2,3] 。
所选孩子的幸福值之和为 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == happiness.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= happiness[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每次选一个孩子，其余未选者幸福值减 $1$（不低于 $0$）。 $n \le 2 \times 10^5$，选 $k$ 个。
>
> 后选的人会被前面的选择连减多次，因此应先选当前幸福值更大者，第 $i$ 个被选者实际贡献 $\max(h-i,0)$。
>
> 降序排序后取前 $k$ 项按上式求和。

为了使得幸福值之和尽可能大，我们应该优先选择幸福值大的孩子。因此，我们可以对孩子按照幸福值从大到小排序，然后依次选择 $k$ 个孩子。对于当前第 $i$ 个孩子，能够得到的幸福值为 $\max(\textit{happiness}[i] - i, 0)$，最后返回这 $k$ 个孩子的幸福值之和。

时间复杂度 $O(n \log n + k)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{happiness}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Selecting a child decreases every other remaining happiness by $1$ (not below $0$). $n \le 2 \times 10^5$ and we pick $k$.
>
> Later picks have been decremented more times, so we should take currently larger values first. The $i$-th pick contributes $\max(h-i,0)$.
>
> Sort decreasingly and sum that formula over the first $k$ children.

To maximize the sum of happiness values, we should prioritize selecting children with higher happiness values. Therefore, we can sort the children in descending order by happiness value, and then select $k$ children in sequence. For the current $i$-th child, the happiness value obtained is $\max(\textit{happiness}[i] - i, 0)$. Finally, return the sum of happiness values of these $k$ children.

The time complexity is $O(n \log n + k)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{happiness}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 happiness 与 k"]) --> A["将 happiness 从大到小排序, ans = 0"]
    A --> B["遍历下标 i = 0 到 k - 1"]
    B --> C["累加贡献 max(happiness[i] - i, 0) 到 ans"]
    C --> D{"i 达到 k?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3075 Maximize Happiness of Selected Children.js](./3075%20Maximize%20Happiness%20of%20Selected%20Children.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-happiness-of-selected-children/description/
 */

/**
 * @param {number[]} happiness
 * @param {number} k
 * @return {number}
 */
function maximumHappinessSum(happiness, k) {
    happiness.sort((a, b)=>b - a);
    let ans = 0;
    for(let i = 0; i < k; ++i){
        const x = happiness[i] - i;
        ans += Math.max(x, 0);
    }
    return ans;
}
```

### Go

> 源码：[3075 Maximize Happiness of Selected Children.go](./3075%20Maximize%20Happiness%20of%20Selected%20Children.go)

```go
// @desc see:https://leetcode.com/problems/maximize-happiness-of-selected-children/description/

func maximumHappinessSum(happiness []int, k int) (ans int64) {
	sort.Ints(happiness)
	for i := 0; i < k; i++ {
		x := happiness[len(happiness)-i-1] - i
		ans += int64(max(x, 0))
	}
	return
}
```

### Rust

> 源码：[3075 Maximize Happiness of Selected Children.rs](./3075%20Maximize%20Happiness%20of%20Selected%20Children.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-happiness-of-selected-children/description/

impl Solution {
    pub fn maximum_happiness_sum(mut happiness: Vec<i32>, k: i32) -> i64 {
        happiness.sort_unstable_by(|a, b| b.cmp(a));

        let mut ans: i64 = 0;
        for i in 0..(k as usize) {
            let x = happiness[i] as i64 - i as i64;
            if x > 0 {
                ans += x;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3075](https://leetcode.cn/problems/maximize-happiness-of-selected-children/description/) · [LeetCode #3075](https://leetcode.com/problems/maximize-happiness-of-selected-children/description/)。
