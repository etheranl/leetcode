# [760. 找出变位映射 (Find Anagram Mappings) 🔒](https://leetcode.cn/problems/find-anagram-mappings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-anagram-mappings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-anagram-mappings/description/) | 源码：[JavaScript](./760%20Find%20Anagram%20Mappings.js) · [Go](./760%20Find%20Anagram%20Mappings.go) · [Rust](./760%20Find%20Anagram%20Mappings.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code>，其中 <code>nums2</code> 是 <code>nums1</code> 的一个<strong> 变位词 </strong>。两个数组都可能包含重复元素。</p>

<p>返回一个下标映射数组 <code>mapping</code>，它将 <code>nums1</code> 映射到 <code>nums2</code>，其中 <code>mapping[i] = j</code> 表示 <code>nums1</code> 中的第 <code>i</code> 个元素出现在 <code>nums2</code> 的第 <code>j</code> 个下标上。如果有多个答案，返回 <strong>任意一个 </strong>。</p>

<p>数组 <code>a</code> 是数组 <code>b</code> 的一个 <strong>变位词 </strong>意味着 <code>b</code> 是通过将 <code>a</code> 中元素的顺序随机打乱生成的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [12,28,46,32,50], nums2 = [50,12,32,46,28]
<strong>输出：</strong>[1,4,3,2,0]
<strong>解释：</strong>因为 nums1 中的第 0 个元素出现在 nums2[1] 上，所以 mapping[0] = 1，而 nums1 中的第 1 个元素出现在 nums2[4] 上，所以 mapping[1] = 4，以此类推。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [84,46], nums2 = [84,46]
<strong>输出：</strong>[0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length &lt;= 100</code></li>
	<li><code>nums2.length == nums1.length</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums2</code> 是 <code>nums1</code> 的一个变位词。</li>
</ul>
<!-- 保持注释以帮助理解题目要求 -->

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 两数组互为变位词，求 $\textit{nums1}$ 各元素在 $\textit{nums2}$ 中的一个下标。长度 $100$，对每个值扫描也可以，哈希一次即可 $O(n)$。
>
> 先记下 $\textit{nums2}$ 中每个值的下标（后者覆盖前者即可），再按 $\textit{nums1}$ 取值。题目允许任意合法映射。

我们用一个哈希表 $d$ 来存储数组 $\textit{nums2}$ 中每个元素及其对应的下标。然后我们遍历数组 $\textit{nums1}$，对于每个元素 $\textit{nums1}[i]$，我们从哈希表 $d$ 中获取其对应的下标并存入结果数组中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The arrays are anagrams; we need one index in $\textit{nums2}$ for each value of $\textit{nums1}$. $n\le 100$, but a map is linear.
>
> Record $\textit{nums2}$ indices (later duplicates overwrite), then look up each $\textit{nums1}[i]$. Any valid mapping is accepted.

We use a hash table $d$ to store each element of the array $\textit{nums2}$ and its corresponding index. Then we iterate through the array $\textit{nums1}$, and for each element $\textit{nums1}[i]$, we retrieve its corresponding index from the hash table $d$ and store it in the result array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入变位数组 nums1 与 nums2"]) --> A["初始化映射表 d"]
    A --> B["遍历 nums2 记录 d[nums2[i]] = i"]
    B --> C["遍历 nums1 元素 num 查表 d[num]"]
    C --> D["将对应下标写入结果数组"]
    D --> Z(["返回下标映射结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[760 Find Anagram Mappings.js](./760%20Find%20Anagram%20Mappings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-anagram-mappings/description/
 */

function anagramMappings(nums1, nums2) {
    const d = new Map();
    for(let i = 0; i < nums2.length; ++i){
        d.set(nums2[i], i);
    }
    return nums1.map((num)=>d.get(num));
}
```

### Go

> 源码：[760 Find Anagram Mappings.go](./760%20Find%20Anagram%20Mappings.go)

```go
// @desc see:https://leetcode.com/problems/find-anagram-mappings/description/

func anagramMappings(nums1 []int, nums2 []int) []int {
	d := map[int]int{}
	for i, x := range nums2 {
		d[x] = i
	}
	ans := make([]int, len(nums1))
	for i, x := range nums1 {
		ans[i] = d[x]
	}
	return ans
}
```

### Rust

> 源码：[760 Find Anagram Mappings.rs](./760%20Find%20Anagram%20Mappings.rs)

```rust
// @desc see:https://leetcode.com/problems/find-anagram-mappings/description/

use std::collections::HashMap;

impl Solution {
    pub fn anagram_mappings(a: Vec<i32>, b: Vec<i32>) -> Vec<i32> {
        let mut hs: HashMap<i32, Vec<i32>> = HashMap::new();
        let n = a.len();
        for (i, &x) in b.iter().enumerate() {
            let indexes = hs.entry(x).or_default();
            indexes.push(i as i32);
        }
        let mut res: Vec<i32> = vec![0; n];
        for (i, &x) in a.iter().enumerate() {
            let indexes = hs.entry(x).or_default();
            res[i] = indexes.pop().unwrap();
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #760](https://leetcode.cn/problems/find-anagram-mappings/description/) · [LeetCode #760](https://leetcode.com/problems/find-anagram-mappings/description/)。
