# [27. 移除元素 (Remove Element)](https://leetcode.cn/problems/remove-element/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-element/description/) | 源码：[JavaScript](./27%20Remove%20Element.js) · [Go](./27%20Remove%20Element.go) · [Rust](./27%20Remove%20Element.rs)

## 题目描述

<p>给你一个数组 <code>nums</code><em>&nbsp;</em>和一个值 <code>val</code>，你需要 <strong><a href="https://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank">原地</a></strong> 移除所有数值等于&nbsp;<code>val</code><em>&nbsp;</em>的元素。元素的顺序可能发生改变。然后返回&nbsp;<code>nums</code>&nbsp;中与&nbsp;<code>val</code>&nbsp;不同的元素的数量。</p>

<p>假设 <code>nums</code> 中不等于 <code>val</code> 的元素数量为 <code>k</code>，要通过此题，您需要执行以下操作：</p>

<ul>
	<li>更改 <code>nums</code> 数组，使 <code>nums</code> 的前 <code>k</code> 个元素包含不等于 <code>val</code> 的元素。<code>nums</code> 的其余元素和 <code>nums</code> 的大小并不重要。</li>
	<li>返回 <code>k</code>。</li>
</ul>

<p><strong>用户评测：</strong></p>

<p>评测机将使用以下代码测试您的解决方案：</p>

<pre>
int[] nums = [...]; // 输入数组
int val = ...; // 要移除的值
int[] expectedNums = [...]; // 长度正确的预期答案。
                            // 它以不等于 val 的值排序。

int k = removeElement(nums, val); // 调用你的实现

assert k == expectedNums.length;
sort(nums, 0, k); // 排序 nums 的前 k 个元素
for (int i = 0; i &lt; k; i++) {
    assert nums[i] == expectedNums[i];
}</pre>

<p>如果所有的断言都通过，你的解决方案将会 <strong>通过</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,2,3], val = 3
<strong>输出：</strong>2, nums = [2,2,_,_]
<strong>解释：</strong>你的函数应该返回 k = 2, 并且 nums<em> </em>中的前两个元素均为 2。
你在返回的 k 个元素之外留下了什么并不重要（因此它们并不计入评测）。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,2,2,3,0,4,2], val = 2
<strong>输出：</strong>5, nums = [0,1,4,0,3,_,_,_]
<strong>解释：</strong>你的函数应该返回 k = 5，并且 nums 中的前五个元素为 0,0,1,3,4。
注意这五个元素可以任意顺序返回。
你在返回的 k 个元素之外留下了什么并不重要（因此它们并不计入评测）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>0 &lt;= val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 题目要求原地移除所有等于 $\textit{val}$ 的元素。若另开数组拷贝剩余元素，时间 $O(n)$， $n \le 100$ 可以接受，但多一次分配并不必要。
>
> 若每次删除都把后面的元素整体前移，最坏时间 $O(n^2)$。评测只要求前 $k$ 个位置覆盖全部非 $\textit{val}$ 元素，相对顺序可以改变。
>
> 因此不必真正「删除」，把需要保留的值依次覆盖到数组前部即可。用 $k$ 记录已写下的个数，遇 $x \neq \textit{val}$ 则写入 $\textit{nums}[k]$ 并将 $k$ 加一。一遍扫描，额外空间 $O(1)$。

我们用变量 $k$ 记录当前不等于 $\textit{val}$ 的元素个数。

遍历数组 $\textit{nums}$，如果当前元素 $x$ 不等于 $\textit{val}$，则将 $x$ 赋值给 $\textit{nums}[k]$，并将 $k$ 自增 $1$。

最后返回 $k$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: One Pass

> **Thinking**
>
> The first idea is a fresh array of everything not equal to $\textit{val}$. $n \le 100$ would pass, but the problem asks for an in-place rewrite, so the extra allocation is unnecessary.
>
> The bottleneck is "deleting" with something like $\textit{erase}$: later elements shift again and again, worst case $O(n^2)$.
>
> The judge only cares that the first $k$ slots hold every non-$\textit{val}$ value; order may change. So overwrite the front of the array with the values we keep.
>
> $k$ counts how many we have written: when $x \neq \textit{val}$, store it at $\textit{nums}[k]$ and increment $k$. One pass, $O(1)$ extra space.

We use the variable $k$ to record the number of elements that are not equal to $\textit{val}$.

Traverse the array $\textit{nums}$, if the current element $x$ is not equal to $\textit{val}$, then assign $x$ to $\textit{nums}[k]$, and increment $k$ by $1$.

Finally, return $k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 val"]) --> A["初始化慢写指针 k = 0"]
    A --> B["遍历每个元素 num"]
    B --> C{"num ≠ val?"}
    C -->|"是"| D["原地写入 nums[k] = num, k++"]
    C -->|"否"| E["跳过等于 val 的元素"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["返回剩余元素个数 k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[27 Remove Element.js](./27%20Remove%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-element/description/
 */

/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let k = 0;
  for (const num of nums) if (num !== val) nums[k++] = num;
  return k;
};
```

### Go

> 源码：[27 Remove Element.go](./27%20Remove%20Element.go)

```go
// @desc see:https://leetcode.com/problems/remove-element/description/

func removeElement(nums []int, val int) int {
	k := 0
	for _, x := range nums {
		if x != val {
			nums[k] = x
			k++
		}
	}
	return k
}
```

### Rust

> 源码：[27 Remove Element.rs](./27%20Remove%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-element/description/

impl Solution {
    pub fn remove_element(nums: &mut Vec<i32>, val: i32) -> i32 {
        let mut k = 0;
        for i in 0..nums.len() {
            if nums[i] != val {
                nums[k] = nums[i];
                k += 1;
            }
        }
        k as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #27](https://leetcode.cn/problems/remove-element/description/) · [LeetCode #27](https://leetcode.com/problems/remove-element/description/)。
