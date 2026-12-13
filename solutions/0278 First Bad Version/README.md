# [278. 第一个错误的版本 (First Bad Version)](https://leetcode.cn/problems/first-bad-version/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`二分查找`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/first-bad-version/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-bad-version/description/) | 源码：[JavaScript](./278%20First%20Bad%20Version.js) · [Go](./278%20First%20Bad%20Version.go) · [Rust](./278%20First%20Bad%20Version.rs)

## 题目描述

<p>你是产品经理，目前正在带领一个团队开发新的产品。不幸的是，你的产品的最新版本没有通过质量检测。由于每个版本都是基于之前的版本开发的，所以错误的版本之后的所有版本都是错的。</p>

<p>假设你有 <code>n</code> 个版本 <code>[1, 2, ..., n]</code>，你想找出导致之后所有版本出错的第一个错误的版本。</p>

<p>你可以通过调用&nbsp;<code>bool isBadVersion(version)</code>&nbsp;接口来判断版本号 <code>version</code> 是否在单元测试中出错。实现一个函数来查找第一个错误的版本。你应该尽量减少对调用 API 的次数。</p>
&nbsp;

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5, bad = 4
<strong>输出：</strong>4
<strong>解释：</strong>
<code>调用 isBadVersion(3) -&gt; false 
调用 isBadVersion(5)&nbsp;-&gt; true 
调用 isBadVersion(4)&nbsp;-&gt; true</code>
<code>所以，4 是第一个错误的版本。</code>
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1, bad = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= bad &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 版本一旦变坏则之后全坏，具有单调性。对 $\textit{isBadVersion}(\textit{mid})$ 为真则答案在左侧含 $\textit{mid}$，否则在右侧。
>
> 二分收缩到 $l=r$ 即为第一个坏版本。

我们定义二分查找的左边界 $l = 1$，右边界 $r = n$。

当 $l < r$ 时，我们计算中间位置 $\textit{mid} = \left\lfloor \frac{l + r}{2} \right\rfloor$，然后调用 `isBadVersion(mid)` 接口，如果返回 $\textit{true}$，则说明第一个错误的版本在 $[l, \textit{mid}]$ 之间，我们令 $r = \textit{mid}$；否则第一个错误的版本在 $[\textit{mid} + 1, r]$ 之间，我们令 $l = \textit{mid} + 1$。

最终返回 $l$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Once a version is bad, every later one is bad. If $\textit{isBadVersion}(\textit{mid})$ then the first bad version lies in the left half including $\textit{mid}$; otherwise it lies to the right.
>
> The search stops at $l=r$, the first bad version.

We define the left boundary of the binary search as $l = 1$ and the right boundary as $r = n$.

While $l < r$, we calculate the middle position $\textit{mid} = \left\lfloor \frac{l + r}{2} \right\rfloor$, then call the `isBadVersion(mid)` API. If it returns $\textit{true}$, it means the first bad version is between $[l, \textit{mid}]$, so we set $r = \textit{mid}$; otherwise, the first bad version is between $[\textit{mid} + 1, r]$, so we set $l = \textit{mid} + 1$.

Finally, we return $l$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入版本总数 n 与 isBadVersion"]) --> A["初始化二分边界 lo = 1, hi = n"]
    A --> B{"lo 小于 hi ?"}
    B -->|"否"| Z(["收敛到 lo == hi, 返回 lo"])
    B -->|"是"| C["计算中点 mid 并调用 isBadVersion(mid)"]
    C -->|"为真"| D["首个错误版本 ≤ mid, 令 hi = mid"]
    C -->|"为假"| E["错误版本在右侧, 令 lo = mid + 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[278 First Bad Version.js](./278%20First%20Bad%20Version.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-bad-version/description/
 */

/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */
var solution = function (isBadVersion) {
  return function (n) {
    let lo = 1, hi = n;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (isBadVersion(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
  };
};
```

### Go

> 源码：[278 First Bad Version.go](./278%20First%20Bad%20Version.go)

```go
// @desc see:https://leetcode.com/problems/first-bad-version/description/

/**
 * Forward declaration of isBadVersion API.
 * @param   version   your guess about first bad version
 * @return 	 	      true if current version is bad
 *			          false if current version is good
 * func isBadVersion(version int) bool;
 */

func firstBadVersion(n int) int {
	l, r := 1, n
	for l < r {
		mid := (l + r) >> 1
		if isBadVersion(mid) {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return l
}
```

### Rust

> 源码：[278 First Bad Version.rs](./278%20First%20Bad%20Version.rs)

```rust
// @desc see:https://leetcode.com/problems/first-bad-version/description/

// The API isBadVersion is defined for you.
// isBadVersion(version:i32)-> bool;
// to call it use self.isBadVersion(version)

impl Solution {
    pub fn first_bad_version(&self, n: i32) -> i32 {
        let (mut l, mut r) = (1, n);
        while l < r {
            let mid = l + (r - l) / 2;
            if self.isBadVersion(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #278](https://leetcode.cn/problems/first-bad-version/description/) · [LeetCode #278](https://leetcode.com/problems/first-bad-version/description/)。
