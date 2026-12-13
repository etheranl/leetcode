# [3432. 统计元素和差值为偶数的分区方案 (Count Partitions with Even Sum Difference)](https://leetcode.cn/problems/count-partitions-with-even-sum-difference/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-partitions-with-even-sum-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-partitions-with-even-sum-difference/description/) | 源码：[JavaScript](./3432%20Count%20Partitions%20with%20Even%20Sum%20Difference.js) · [Go](./3432%20Count%20Partitions%20with%20Even%20Sum%20Difference.go) · [Rust](./3432%20Count%20Partitions%20with%20Even%20Sum%20Difference.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p><strong>分区</strong>&nbsp;是指将数组按照下标&nbsp;<code>i</code>&nbsp;（<code>0 &lt;= i &lt; n - 1</code>）划分成两个 <strong>非空</strong> 子数组，其中：</p>

<ul>
	<li>左子数组包含区间&nbsp;<code>[0, i]</code>&nbsp;内的所有下标。</li>
	<li>右子数组包含区间&nbsp;<code>[i + 1, n - 1]</code>&nbsp;内的所有下标。</li>
</ul>

<p>对左子数组和右子数组先求元素 <strong>和</strong> 再做 <strong>差</strong> ，统计并返回差值为 <strong>偶数</strong> 的 <strong>分区</strong> 方案数。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><b>输入：</b><span class="example-io">nums = [10,10,3,7,6]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<p>共有 4 个满足题意的分区方案：</p>

<ul>
	<li><code>[10]</code>、<code>[10, 3, 7, 6]</code>&nbsp;元素和的差值为&nbsp;<code>10 - 26 = -16</code>&nbsp;，是偶数。</li>
	<li><code>[10, 10]</code>、<code>[3, 7, 6]</code> 元素和的差值为&nbsp;<code>20 - 16 = 4</code>，是偶数。</li>
	<li><code>[10, 10, 3]</code>、<code>[7, 6]</code> 元素和的差值为&nbsp;<code>23 - 13 = 10</code>，是偶数。</li>
	<li><code>[10, 10, 3, 7]</code>、<code>[6]</code> 元素和的差值为&nbsp;<code>30 - 6 = 24</code>，是偶数。</li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<p>不存在元素和的差值为偶数的分区方案。</p>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,4,6,8]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<p>所有分区方案都满足元素和的差值为偶数。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 统计使左右两段和之差为偶数的切分。差与两段和的奇偶完全由「总与左段是否同奇偶」决定，不必每次重算整段。
>
> $l-r$ 为偶数当且仅当 $l$ 与 $r$ 同奇偶，也即 $2l$ 与总和同奇偶——实际上 $l-r=2l-\textit{total}$，故只需 $l$ 与 $\textit{total}/2$ 的整数差为偶数，等价于 $\textit{total}$ 为偶数时任意切分都合法，但实现上直接维护 $l,r$ 更直观。
>
> 从左向右把元素从 $r$ 移到 $l$，对前 $n-1$ 个切点检查 $(l-r)\bmod 2=0$。

我们用两个变量 $l$ 和 $r$ 分别表示左子数组和右子数组的和，初始时 $l = 0$，而 $r = \sum_{i=0}^{n-1} \textit{nums}[i]$。

接下来，我们遍历前 $n - 1$ 个元素，每次将当前元素加到左子数组中，同时从右子数组中减去当前元素，然后判断 $l - r$ 是否为偶数，如果是则答案加一。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> We count cuts whose left and right sums differ by an even number. The parity of the difference is determined by the two running sums, so the whole array need not be rescanned.
>
> $l-r$ is even iff $l$ and $r$ have the same parity. Since $l-r=2l-\textit{total}$, we can just maintain $l$ and $r$ while moving the cut.
>
> Shift each of the first $n-1$ elements from $r$ into $l$ and count the cuts with $(l-r)\bmod 2=0$.

We use two variables $l$ and $r$ to represent the sum of the left subarray and the right subarray, respectively. Initially, $l = 0$ and $r = \sum_{i=0}^{n-1} \textit{nums}[i]$.

Next, we traverse the first $n - 1$ elements. Each time, we add the current element to the left subarray and subtract it from the right subarray. Then, we check if $l - r$ is even. If it is, we increment the answer by one.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算总和 r，初始化 l=0 与 ans=0"]
    A --> B{"遍历前 n-1 个元素 x?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C["左和 l+=x，右和 r-=x"]
    C --> D{"(l - r) % 2 == 0?"}
    D -->|"是"| E["方案数 ans 加一"]
    D -->|"否"| B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3432 Count Partitions with Even Sum Difference.js](./3432%20Count%20Partitions%20with%20Even%20Sum%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-partitions-with-even-sum-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countPartitions(nums) {
    let l = 0;
    let r = nums.reduce((a, b)=>a + b, 0);
    let ans = 0;
    for (const x of nums.slice(0, -1)){
        l += x;
        r -= x;
        ans += (l - r) % 2 === 0 ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[3432 Count Partitions with Even Sum Difference.go](./3432%20Count%20Partitions%20with%20Even%20Sum%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/count-partitions-with-even-sum-difference/description/

func countPartitions(nums []int) (ans int) {
	l, r := 0, 0
	for _, x := range nums {
		r += x
	}
	for _, x := range nums[:len(nums)-1] {
		l += x
		r -= x
		if (l-r)%2 == 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3432 Count Partitions with Even Sum Difference.rs](./3432%20Count%20Partitions%20with%20Even%20Sum%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/count-partitions-with-even-sum-difference/description/

impl Solution {
    pub fn count_partitions(nums: Vec<i32>) -> i32 {
        let mut l: i64 = 0;
        let mut r: i64 = nums.iter().map(|&x| x as i64).sum();
        let mut ans: i32 = 0;

        for &x in nums[..nums.len() - 1].iter() {
            l += x as i64;
            r -= x as i64;
            if (l - r) % 2 == 0 {
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3432](https://leetcode.cn/problems/count-partitions-with-even-sum-difference/description/) · [LeetCode #3432](https://leetcode.com/problems/count-partitions-with-even-sum-difference/description/)。
