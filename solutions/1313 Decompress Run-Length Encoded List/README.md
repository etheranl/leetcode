# [1313. 解压缩编码列表 (Decompress Run-Length Encoded List)](https://leetcode.cn/problems/decompress-run-length-encoded-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/decompress-run-length-encoded-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decompress-run-length-encoded-list/description/) | 源码：[JavaScript](./1313%20Decompress%20Run-Length%20Encoded%20List.js) · [Go](./1313%20Decompress%20Run-Length%20Encoded%20List.go) · [Rust](./1313%20Decompress%20Run-Length%20Encoded%20List.rs)

## 题目描述

<p>给你一个以行程长度编码压缩的整数列表 <code>nums</code> 。</p>

<p>考虑每对相邻的两个元素 <code>[freq, val] = [nums[2*i], nums[2*i+1]]</code> （其中 <code>i >= 0</code> ），每一对都表示解压后子列表中有 <code>freq</code> 个值为 <code>val</code> 的元素，你需要从左到右连接所有子列表以生成解压后的列表。</p>

<p>请你返回解压后的列表。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>[2,4,4,4]
<strong>解释：</strong>第一对 [1,2] 代表着 2 的出现频次为 1，所以生成数组 [2]。
第二对 [3,4] 代表着 4 的出现频次为 3，所以生成数组 [4,4,4]。
最后将它们串联到一起 [2] + [4,4,4] = [2,4,4,4]。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2,3]
<strong>输出：</strong>[1,3,3]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= nums.length <= 100</code></li>
	<li><code>nums.length % 2 == 0</code></li>
	<li><code>1 <= nums[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 编码以 $(\textit{freq},\textit{val})$ 成对给出，按题意展开即可。没有重叠或依赖，从左到右每次取出一对，把 $\textit{val}$ 重复 $\textit{freq}$ 次写入答案。

我们可以直接模拟题目描述的过程，从左到右遍历数组 $\textit{nums}$，每次取出两个数 $\textit{freq}$ 和 $\textit{val}$，然后将 $\textit{val}$ 重复 $\textit{freq}$ 次，将这 $\textit{freq}$ 个 $\textit{val}$ 加入答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。我们只需要遍历一次数组 $\textit{nums}$ 即可。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The encoding is pairs $(\textit{freq},\textit{val})$; expanding them is the statement itself. There is no overlap. Walking the array two at a time and repeating $\textit{val}$ $\textit{freq}$ times builds the answer.

We can directly simulate the process described in the problem. Traverse the array $\textit{nums}$ from left to right, each time taking out two numbers $\textit{freq}$ and $\textit{val}$, then repeat $\textit{val}$ $\textit{freq}$ times, and add these $\textit{freq}$ $\textit{val}$s to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$. We only need to traverse the array $\textit{nums}$ once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入游程编码数组 nums"]) --> A["指针 i 从 0 起每次步进 2"]
    A --> B["读取频次 freq = nums[i] 与值 val = nums[i+1]"]
    B --> C["循环将 val 追加 freq 次到 ans"]
    C --> D{"i 小于 nums.length?"}
    D -->|"是"| A
    D -->|"否"| Z(["返回解压数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1313 Decompress Run-Length Encoded List.js](./1313%20Decompress%20Run-Length%20Encoded%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decompress-run-length-encoded-list/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function decompressRLElist(nums) {
    const ans = [];
    for(let i = 0; i < nums.length; i += 2){
        for(let j = 0; j < nums[i]; j++){
            ans.push(nums[i + 1]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1313 Decompress Run-Length Encoded List.go](./1313%20Decompress%20Run-Length%20Encoded%20List.go)

```go
// @desc see:https://leetcode.com/problems/decompress-run-length-encoded-list/description/

func decompressRLElist(nums []int) (ans []int) {
	for i := 1; i < len(nums); i += 2 {
		for j := 0; j < nums[i-1]; j++ {
			ans = append(ans, nums[i])
		}
	}
	return
}
```

### Rust

> 源码：[1313 Decompress Run-Length Encoded List.rs](./1313%20Decompress%20Run-Length%20Encoded%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/decompress-run-length-encoded-list/description/

impl Solution {
    pub fn decompress_rl_elist(nums: Vec<i32>) -> Vec<i32> {
        let mut ans = Vec::new();
        let n = nums.len();
        let mut i = 0;
        while i < n {
            let freq = nums[i];
            let val = nums[i + 1];
            for _ in 0..freq {
                ans.push(val);
            }
            i += 2;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1313](https://leetcode.cn/problems/decompress-run-length-encoded-list/description/) · [LeetCode #1313](https://leetcode.com/problems/decompress-run-length-encoded-list/description/)。
