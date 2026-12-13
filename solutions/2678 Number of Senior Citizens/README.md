# [2678. 老人的数目 (Number of Senior Citizens)](https://leetcode.cn/problems/number-of-senior-citizens/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-senior-citizens/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-senior-citizens/description/) | 源码：[JavaScript](./2678%20Number%20of%20Senior%20Citizens.js) · [Go](./2678%20Number%20of%20Senior%20Citizens.go) · [Rust](./2678%20Number%20of%20Senior%20Citizens.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串数组&nbsp;<code>details</code>&nbsp;。<code>details</code>&nbsp;中每个元素都是一位乘客的信息，信息用长度为 <code>15</code>&nbsp;的字符串表示，表示方式如下：</p>

<ul>
	<li>前十个字符是乘客的手机号码。</li>
	<li>接下来的一个字符是乘客的性别。</li>
	<li>接下来两个字符是乘客的年龄。</li>
	<li>最后两个字符是乘客的座位号。</li>
</ul>

<p>请你返回乘客中年龄 <strong>严格大于 60 岁</strong>&nbsp;的人数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>details = ["7868190130M7522","5303914400F9211","9273338290F4010"]
<b>输出：</b>2
<b>解释：</b>下标为 0 ，1 和 2 的乘客年龄分别为 75 ，92 和 40 。所以有 2 人年龄大于 60 岁。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>details = ["1313579440F2036","2921522980M5644"]
<b>输出：</b>0
<b>解释：</b>没有乘客的年龄大于 60 岁。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= details.length &lt;= 100</code></li>
	<li><code>details[i].length == 15</code></li>
	<li><code>details[i]</code>&nbsp;中的数字只包含&nbsp;<code>'0'</code>&nbsp;到&nbsp;<code>'9'</code>&nbsp;。</li>
	<li><code>details[i][10]</code>&nbsp;是 <code>'M'</code>&nbsp;，<code>'F'</code>&nbsp;或者&nbsp;<code>'O'</code>&nbsp;之一。</li>
	<li>所有乘客的手机号码和座位号互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 每条记录定长，年龄固定占第 $12$、 $13$ 位。抽出这两位转整数后与 $60$ 比较即可计数，不必解析其余字段。

我们可以遍历 `details` 中的每个字符串 $x$，并将 $x$ 的第 $12$ 和第 $13$ 个字符（下标为 $11$, $12$）转换为整数，判断是否大于 $60$，如果是则将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是 $\textit{details}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> Each record is fixed-width and the age occupies characters $12$ and $13$. Parsing those two digits and comparing with $60$ counts seniors without reading the other fields.

We can traverse each string $x$ in `details` and convert the $12$th and $13$th characters (indexed at $11$ and $12$) of $x$ to integers, and check if they are greater than $60$. If so, we add one to the answer.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{details}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入乘客信息字符串数组 details"]) --> A["初始化老人计数 ans = 0"]
    A --> B["遍历每条记录 x，截取第 12-13 位 x.slice(11, 13)"]
    B --> C{"转换后的年龄 大于 60?"}
    C -->|"是"| D["ans 加一"]
    C -->|"否"| E["继续下一条记录"]
    D --> E
    E --> Z(["返回老人总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2678 Number of Senior Citizens.js](./2678%20Number%20of%20Senior%20Citizens.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-senior-citizens/description/
 */

/**
 * @param {string[]} details
 * @return {number}
 */
function countSeniors(details) {
    return details.filter((x)=>+x.slice(11, 13) > 60).length;
}
```

### Go

> 源码：[2678 Number of Senior Citizens.go](./2678%20Number%20of%20Senior%20Citizens.go)

```go
// @desc see:https://leetcode.com/problems/number-of-senior-citizens/description/

func countSeniors(details []string) (ans int) {
	for _, x := range details {
		age, _ := strconv.Atoi(x[11:13])
		if age > 60 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2678 Number of Senior Citizens.rs](./2678%20Number%20of%20Senior%20Citizens.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-senior-citizens/description/

impl Solution {
    pub fn count_seniors(details: Vec<String>) -> i32 {
        details
            .iter()
            .filter_map(|s| s[11..13].parse::<i32>().ok())
            .filter(|&age| age > 60)
            .count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2678](https://leetcode.cn/problems/number-of-senior-citizens/description/) · [LeetCode #2678](https://leetcode.com/problems/number-of-senior-citizens/description/)。
