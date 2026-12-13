# [2155. 分组得分最高的所有下标 (All Divisions With the Highest Score of a Binary Array)](https://leetcode.cn/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/) | 源码：[JavaScript](./2155%20All%20Divisions%20With%20the%20Highest%20Score%20of%20a%20Binary%20Array.js) · [Go](./2155%20All%20Divisions%20With%20the%20Highest%20Score%20of%20a%20Binary%20Array.go) · [Rust](./2155%20All%20Divisions%20With%20the%20Highest%20Score%20of%20a%20Binary%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二进制数组 <code>nums</code> ，数组长度为 <code>n</code> 。<code>nums</code> 可以按下标 <code>i</code>（ <code>0 &lt;= i &lt;= n</code> ）拆分成两个数组（可能为空）：<code>nums<sub>left</sub></code> 和 <code>nums<sub>right</sub></code> 。</p>

<ul>
	<li><code>nums<sub>left</sub></code> 包含 <code>nums</code> 中从下标 <code>0</code> 到 <code>i - 1</code> 的所有元素<strong>（包括 </strong><code>0</code><strong> 和 </strong><code>i - 1</code><strong> ）</strong>，而 <code>nums<sub>right</sub></code> 包含 <code>nums</code> 中从下标 <code>i</code> 到 <code>n - 1</code> 的所有元素<strong>（包括 </strong><code>i</code><strong> 和 </strong><code>n - 1</code><strong> ）。</strong></li>
	<li>如果 <code>i == 0</code> ，<code>nums<sub>left</sub></code> 为 <strong>空</strong> ，而 <code>nums<sub>right</sub></code> 将包含 <code>nums</code> 中的所有元素。</li>
	<li>如果 <code>i == n</code> ，<code>nums<sub>left</sub></code> 将包含 <code>nums</code> 中的所有元素，而 <code>nums<sub>right</sub></code> 为 <strong>空</strong> 。</li>
</ul>

<p>下标 <code>i</code><strong> </strong>的<strong> 分组得分</strong> 为 <code>nums<sub>left</sub></code> 中 <code>0</code> 的个数和 <code>nums<sub>right</sub></code> 中 <code>1</code> 的个数之<strong> 和</strong> 。</p>

<p>返回 <strong>分组得分 最高</strong> 的 <strong>所有不同下标</strong> 。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,0,1,0]
<strong>输出：</strong>[2,4]
<strong>解释：</strong>按下标分组
- 0 ：nums<sub>left</sub> 为 [] 。nums<sub>right</sub> 为 [0,0,<em><strong>1</strong></em>,0] 。得分为 0 + 1 = 1 。
- 1 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>] 。nums<sub>right</sub> 为 [0,<em><strong>1</strong></em>,0] 。得分为 1 + 1 = 2 。
- 2 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>,<em><strong>0</strong></em>] 。nums<sub>right</sub> 为 [<em><strong>1</strong></em>,0] 。得分为 2 + 1 = 3 。
- 3 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>,<em><strong>0</strong></em>,1] 。nums<sub>right</sub> 为 [0] 。得分为 2 + 0 = 2 。
- 4 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>,<em><strong>0</strong></em>,1,<em><strong>0</strong></em>] 。nums<sub>right</sub> 为 [] 。得分为 3 + 0 = 3 。
下标 2 和 4 都可以得到最高的分组得分 3 。
注意，答案 [4,2] 也被视为正确答案。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [0,0,0]
<strong>输出：</strong>[3]
<strong>解释：</strong>按下标分组
- 0 ：nums<sub>left</sub> 为 [] 。nums<sub>right</sub> 为 [0,0,0] 。得分为 0 + 0 = 0 。
- 1 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>] 。nums<sub>right</sub> 为 [0,0] 。得分为 1 + 0 = 1 。
- 2 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>,<em><strong>0</strong></em>] 。nums<sub>right</sub> 为 [0] 。得分为 2 + 0 = 2 。
- 3 ：nums<sub>left</sub> 为 [<em><strong>0</strong></em>,<em><strong>0</strong></em>,<em><strong>0</strong></em>] 。nums<sub>right</sub> 为 [] 。得分为 3 + 0 = 3 。
只有下标 3 可以得到最高的分组得分 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,1]
<strong>输出：</strong>[0]
<strong>解释：</strong>按下标分组
- 0 ：nums<sub>left</sub> 为 [] 。nums<sub>right</sub> 为 [<em><strong>1</strong></em>,<em><strong>1</strong></em>] 。得分为 0 + 2 = 2 。
- 1 ：nums<sub>left</sub> 为 [1] 。nums<sub>right</sub> 为 [<em><strong>1</strong></em>] 。得分为 0 + 1 = 1 。
- 2 ：nums<sub>left</sub> 为 [1,1] 。nums<sub>right</sub> 为 [] 。得分为 0 + 0 = 0 。
只有下标 0 可以得到最高的分组得分 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 下标 $i$ 的得分是左侧 $0$ 的个数加右侧 $1$ 的个数。若每个 $i$ 都重新扫描左右，时间为 $O(n^2)$。
>
> 从左到右移动分割点时，左侧 $0$ 与右侧 $1$ 各增减一个当前元素，可用两个计数器滚动。同时维护最高分及其下标列表。
>
> $\textit{l0}$ 累加 $x\oplus 1$， $\textit{r1}$ 减去 $x$，比较 $t$ 与 $mx$ 以更新答案。

我们从 $i = 0$ 开始，用两个变量 $\textit{l0}$ 和 $\textit{r1}$ 分别记录 $i$ 左侧和右侧的 $1$ 的个数，初始时 $\textit{l0} = 0$，而 $\textit{r1} = \sum \textit{nums}$。

我们遍历数组 $\textit{nums}$，对于每个 $i$，更新 $\textit{l0}$ 和 $\textit{r1}$，计算当前分组得分 $t = \textit{l0} + \textit{r1}$，如果 $t$ 等于当前最大分组得分 $mx$，则将 $i$ 加入答案数组，如果 $t$ 大于 $mx$，则更新 $mx$ 为 $t$，并将答案数组清空，然后将 $i$ 加入答案数组。

遍历结束后，返回答案数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> The score at $i$ is zeros on the left plus ones on the right. Rescanning both sides for every $i$ is $O(n^2)$.
>
> Moving the cut one step updates those two counts by the current bit. We roll $\textit{l0}$ and $\textit{r1}$ and keep the best score together with its indices.
>
> Add $x\oplus 1$ to $\textit{l0}$, subtract $x$ from $\textit{r1}$, and refresh the list when $t$ ties or beats $mx$.

We start from $i = 0$, using two variables $\textit{l0}$ and $\textit{r1}$ to respectively record the number of $1$s to the left and right of $i$. Initially, $\textit{l0} = 0$, while $\textit{r1} = \sum \textit{nums}$.

We iterate through the array $\textit{nums}$. For each $i$, we update $\textit{l0}$ and $\textit{r1}$, calculate the current grouping score $t = \textit{l0} + \textit{r1}$. If $t$ equals the current maximum grouping score $mx$, then we add $i$ to the answer array. If $t$ is greater than $mx$, we update $mx$ to $t$, clear the answer array, and then add $i$ to the answer array.

After the iteration ends, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, 置 l0=0, r1=sum(nums), mx=r1, ans=[0]"]) --> A["枚举分割点 i = 1..n, 取刚左移的元素 x = nums[i-1]"]
    A --> B["滚动更新左零 l0 += (x xor 1) 与右一 r1 -= x, 得分 t = l0 + r1"]
    B --> C{"比较 t 与最高分 mx?"}
    C -->|"t 大于 mx"| D["更新 mx = t, 重置 ans = [i]"]
    C -->|"t 等于 mx"| E["将当前下标 i 追加进 ans"]
    C -->|"t 小于 mx"| A
    D --> A
    E --> A
    E -->|"遍历结束"| Z(["返回最高分下标列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2155 All Divisions With the Highest Score of a Binary Array.js](./2155%20All%20Divisions%20With%20the%20Highest%20Score%20of%20a%20Binary%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function maxScoreIndices(nums) {
    const n = nums.length;
    let [l0, r1] = [
        0,
        nums.reduce((a, b)=>a + b, 0)
    ];
    let mx = r1;
    const ans = [
        0
    ];
    for(let i = 1; i <= n; ++i){
        const x = nums[i - 1];
        l0 += x ^ 1;
        r1 -= x;
        const t = l0 + r1;
        if (mx === t) {
            ans.push(i);
        } else if (mx < t) {
            mx = t;
            ans.length = 0;
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2155 All Divisions With the Highest Score of a Binary Array.go](./2155%20All%20Divisions%20With%20the%20Highest%20Score%20of%20a%20Binary%20Array.go)

```go
// @desc see:https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/

func maxScoreIndices(nums []int) []int {
	l0, r1 := 0, 0
	for _, x := range nums {
		r1 += x
	}
	mx := r1
	ans := []int{0}
	for i, x := range nums {
		l0 += x ^ 1
		r1 -= x
		t := l0 + r1
		if mx == t {
			ans = append(ans, i+1)
		} else if mx < t {
			mx = t
			ans = []int{i + 1}
		}
	}
	return ans
}
```

### Rust

> 源码：[2155 All Divisions With the Highest Score of a Binary Array.rs](./2155%20All%20Divisions%20With%20the%20Highest%20Score%20of%20a%20Binary%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/

impl Solution {
    pub fn max_score_indices(nums: Vec<i32>) -> Vec<i32> {
        let mut l0 = 0;
        let mut r1: i32 = nums.iter().sum();
        let mut mx = r1;
        let mut ans = vec![0];

        for i in 1..=nums.len() {
            let x = nums[i - 1];
            l0 += x ^ 1;
            r1 -= x;
            let t = l0 + r1;
            if mx == t {
                ans.push(i as i32);
            } else if mx < t {
                mx = t;
                ans = vec![i as i32];
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2155](https://leetcode.cn/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/) · [LeetCode #2155](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/description/)。
