# [3282. 到达数组末尾的最大得分 (Reach End of Array With Max Score)](https://leetcode.cn/problems/reach-end-of-array-with-max-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/reach-end-of-array-with-max-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reach-end-of-array-with-max-score/description/) | 源码：[JavaScript](./3282%20Reach%20End%20of%20Array%20With%20Max%20Score.js) · [Go](./3282%20Reach%20End%20of%20Array%20With%20Max%20Score.go) · [Rust](./3282%20Reach%20End%20of%20Array%20With%20Max%20Score.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你的目标是从下标 <code>0</code>&nbsp;出发，到达下标 <code>n - 1</code>&nbsp;处。每次你只能移动到&nbsp;<strong>更大</strong>&nbsp;的下标处。</p>

<p>从下标 <code>i</code>&nbsp;跳到下标 <code>j</code>&nbsp;的得分为&nbsp;<code>(j - i) * nums[i]</code>&nbsp;。</p>

<p>请你返回你到达最后一个下标处能得到的 <strong>最大总得分</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,1,5]</span></p>

<p><b>输出：</b>7</p>

<p><b>解释：</b></p>

<p>一开始跳到下标 1 处，然后跳到最后一个下标处。总得分为&nbsp;<code>1 * 1 + 2 * 3 = 7</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,3,1,3,2]</span></p>

<p><b>输出：</b>16</p>

<p><strong>解释：</strong></p>

<p>直接跳到最后一个下标处。总得分为&nbsp;<code>4 * 4 = 16</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 从 $i$ 跳到 $j$ 得 $(j-i)\times \textit{nums}[i]$，可理解为中间每走一格都加上 $\textit{nums}[i]$。 $n\le 10^5$，若某次跳到更小的 $\textit{nums}[j]$ 再出发，中间那些格用 $\textit{nums}[i]$ 计价更优，故不应跳到更小值。
>
> 维护从左到当前的最大值 $mx$，对除终点外的每一格累加 $mx$。等价于总是在「历史最大」上停留到必须离开。线性。

假设我们从下标 $i$，跳到下标 $j$，那么得分为 $(j - i) \times \textit{nums}[i]$。这相当于我们走了 $j - i$ 步，每一步都得到了 $\textit{nums}[i]$ 的得分。然后我们从 $j$ 继续跳到下一个下标 $k$，得分为 $(k - j) \times \textit{nums}[j]$，以此类推。如果 $\textit{nums}[i] \gt \textit{nums}[j]$，那么我们就不应该从 $i$ 跳到 $j$，因为这样得到的得分一定比从 $i$ 直接跳到 $k$ 得到的得分要少。因此，我们每一次应该跳到下一个比当前下标对应的值更大的下标。

我们可以维护一个变量 $mx$，表示当前为止，我们遇到的最大的 $\textit{nums}[i]$ 的值。然后我们从左到右遍历数组，直到倒数第二个元素，每次更新 $mx$，并且累加得分。

遍历结束后，我们得到的就是最大的总得分。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> A jump $i\to j$ scores $(j-i)\times \textit{nums}[i]$, i.e. $\textit{nums}[i]$ for every skipped step. $n\le 10^5$. Jumping to a smaller $\textit{nums}[j]$ cannot beat staying on $\textit{nums}[i]$ for those steps, so we never jump to a smaller value.
>
> Keep the prefix maximum $mx$ and add it for every index except the last. That is the score of always riding the running maximum. Linear time.

Suppose we jump from index $i$ to index $j$, then the score is $(j - i) \times \textit{nums}[i]$. This is equivalent to taking $j - i$ steps, and each step earns a score of $\textit{nums}[i]$. Then we continue to jump from $j$ to the next index $k$, and the score is $(k - j) \times \textit{nums}[j]$, and so on. If $\textit{nums}[i] \gt \textit{nums}[j]$, then we should not jump from $i$ to $j$, because the score obtained this way is definitely less than the score obtained by jumping directly from $i$ to $k$. Therefore, each time we should jump to the next index with a value greater than the current index.

We can maintain a variable $mx$ to represent the maximum value of $\textit{nums}[i]$ encountered so far. Then we traverse the array from left to right until the second-to-last element, updating $mx$ each time and accumulating the score.

After the traversal, the result is the maximum total score.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化得分 ans = 0，前缀最大值 mx = 0"]
    A --> B["遍历除末位外的元素 x = nums[0..n-2]"]
    B --> C["更新历史最大值 mx = max(mx, x)"]
    C --> D["累加当前步得分 ans += mx"]
    D --> E{"是否到达倒数第二位?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大总得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3282 Reach End of Array With Max Score.js](./3282%20Reach%20End%20of%20Array%20With%20Max%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reach-end-of-array-with-max-score/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMaximumScore(nums) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of nums.slice(0, -1)){
        mx = Math.max(mx, x);
        ans += mx;
    }
    return ans;
}
```

### Go

> 源码：[3282 Reach End of Array With Max Score.go](./3282%20Reach%20End%20of%20Array%20With%20Max%20Score.go)

```go
// @desc see:https://leetcode.com/problems/reach-end-of-array-with-max-score/description/

func findMaximumScore(nums []int) (ans int64) {
	mx := 0
	for _, x := range nums[:len(nums)-1] {
		mx = max(mx, x)
		ans += int64(mx)
	}
	return
}
```

### Rust

> 源码：[3282 Reach End of Array With Max Score.rs](./3282%20Reach%20End%20of%20Array%20With%20Max%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/reach-end-of-array-with-max-score/description/

impl Solution {
    pub fn find_maximum_score(nums: Vec<i32>) -> i64 {
        let mut nums = nums;
        let mut prev = 0;

        nums.pop();

        nums.into_iter()
            .map(|num| {
                prev = prev.max(u64::from(num.cast_unsigned()));

                prev
            })
            .sum::<u64>()
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3282](https://leetcode.cn/problems/reach-end-of-array-with-max-score/description/) · [LeetCode #3282](https://leetcode.com/problems/reach-end-of-array-with-max-score/description/)。
