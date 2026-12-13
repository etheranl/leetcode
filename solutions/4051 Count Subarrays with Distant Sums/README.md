# [4051. 统计遥远子数组的数目 (Count Subarrays with Distant Sums)](https://leetcode.cn/problems/count-subarrays-with-distant-sums/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-distant-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-distant-sums/description/) · [源码文件](./4051%20Count%20Subarrays%20with%20Distant%20Sums.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，以及两个整数 <code>goal</code> 和 <code>k</code> 。</p>

<p>如果一个&nbsp;<strong>子数组</strong> <code>nums[i..j]</code> 满足其元素和与 <code>goal</code> 之间的&nbsp;<strong>绝对差</strong><strong>至少&nbsp;</strong>为 <code>k</code> ，则称其为&nbsp;<strong>遥远的&nbsp;</strong>。</p>

<p>返回&nbsp;<strong>遥远的&nbsp;</strong>子数组的数量。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的<strong>非空</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1], goal = 4, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>k = 1</code> ，遥远的子数组为：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>j</code></th>
			<th style="border: 1px solid black;"><code>nums[i..j]</code></th>
			<th style="border: 1px solid black;">元素和</th>
			<th style="border: 1px solid black;"><code>abs(sum - goal)</code></th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[2]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>[2, 1]</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 5。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,-1,3], goal = 2, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>k = 2</code> ，遥远的子数组为：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>j</code></th>
			<th style="border: 1px solid black;"><code>nums[i..j]</code></th>
			<th style="border: 1px solid black;">元素和</th>
			<th style="border: 1px solid black;"><code>abs(sum - goal)</code></th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>[-1]</code></td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>[2, -1, 3]</code></td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-3,1,2], goal = 0, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>k = 3</code> ，遥远的子数组为：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>j</code></th>
			<th style="border: 1px solid black;"><code>nums[i..j]</code></th>
			<th style="border: 1px solid black;">元素和</th>
			<th style="border: 1px solid black;"><code>abs(sum - goal)</code></th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>[-3]</code></td>
			<td style="border: 1px solid black;">-3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= goal &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 树状数组

> **思考**
>
> 子数组个数是平方级的， $n = 10^5$ 不能枚举。条件 $|\textit{sum} - \textit{goal}| \ge k$ 的补集是 $|\textit{sum} - \textit{goal}| < k$，从总数里减去更干净。
>
> 前缀和把子数组和变成两点之差。枚举右端点时，要统计已经出现、落在某个数值区间内的左端前缀和。
>
> 对前缀和排序后用二分定位，再用树状数组维护出现次数：先查询区间，再插入当前值。

设 $s$ 为 $\textit{nums}$ 的前缀和数组（ $s[0] = 0$）。子数组 $\textit{nums}[L..R-1]$ 的和等于 $s[R] - s[L]$，它是遥远的当且仅当 $|s[R] - s[L] - \textit{goal}| \ge k$。

非空子数组的总数为 $\frac{n(n+1)}{2}$。我们统计不满足条件的子数组，即 $|s[R] - s[L] - \textit{goal}| < k$，再从总数中减去。

该不等式等价于

$$
s[R] - \textit{goal} - k < s[L] < s[R] - \textit{goal} + k
$$

也即 $s[L]$ 落在闭区间 $[s[R] - \textit{goal} - k + 1,\, s[R] - \textit{goal} + k - 1]$ 内。

从左到右枚举前缀和 $v = s[R]$。对已经插入的前缀和，查询落在 $[a, b]$ 内的个数并从答案中减去，再把 $v$ 插入。离散化时将 $s$ 排序，用二分定位树状数组下标。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Indexed Tree

> **Thinking**
>
> There are quadratically many subarrays, so $n = 10^5$ rules out enumeration. The complement of $|\textit{sum} - \textit{goal}| \ge k$ is $|\textit{sum} - \textit{goal}| < k$; subtracting that count from the total is cleaner.
>
> Prefix sums turn a subarray sum into a difference of two points. For each right endpoint we need how many earlier prefix sums fall inside a numeric interval.
>
> After sorting the prefix sums we binary-search the Fenwick indices, query the interval, then insert the current value.

Let $s$ be the prefix-sum array of $\textit{nums}$ ($s[0] = 0$). The sum of the subarray $\textit{nums}[L..R-1]$ is $s[R] - s[L]$, and it is distant if and only if $|s[R] - s[L] - \textit{goal}| \ge k$.

There are $\frac{n(n+1)}{2}$ nonempty subarrays. We count those that fail the condition, i.e. $|s[R] - s[L] - \textit{goal}| < k$, and subtract that count from the total.

The inequality is equivalent to

$$
s[R] - \textit{goal} - k < s[L] < s[R] - \textit{goal} + k
$$

that is, $s[L]$ lies in the closed interval $[s[R] - \textit{goal} - k + 1,\, s[R] - \textit{goal} + k - 1]$.

Enumerate the prefix sums $v = s[R]$ from left to right. Among the prefix sums already inserted, query how many fall in $[a, b]$ and subtract that from the answer, then insert $v$. For discretization we sort $s$ and locate Binary Indexed Tree indices by binary search.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, goal 与阈值 k"]) --> A["计算前缀和并离散化排序建树状数组"]
    A --> B["初始化总子数组对数减去近邻补集"]
    B --> C["扫描右端前缀和 s[r], 二分定位区间界排名"]
    C --> D["树状数组查询 |sum - goal| 小于 k 的左端点数并扣除"]
    D --> E["将当前前缀和 s[r] 插入树状数组"]
    E --> F{"遍历完所有右端点?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回遥远子数组总数"])
```

## 代码实现 / Implementation

> 源码：[4051 Count Subarrays with Distant Sums.js](./4051%20Count%20Subarrays%20with%20Distant%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-distant-sums/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
    }
    update(x, delta) {
        while(x <= this.n){
            this.c[x] += delta;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
/**
 * @param {number[]} nums
 * @param {number} goal
 * @param {number} k
 * @return {number}
 */
function distantSubarrays(nums, goal, k) {
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        s[i + 1] = s[i] + nums[i];
    }
    const st = [
        ...s
    ].sort((a, b)=>a - b);
    let ans = n * (n + 1) / 2;
    const bit = new BinaryIndexedTree(st.length + 1);
    for (const v of s){
        const a = v - goal - k + 1;
        const b = v - goal + k - 1;
        const l = _sortedIndex(st, a) + 1;
        const r = _sortedIndex(st, b + 1);
        if (l <= r) {
            ans -= bit.query(r) - bit.query(l - 1);
        }
        bit.update(_sortedIndex(st, v) + 1, 1);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4051](https://leetcode.cn/problems/count-subarrays-with-distant-sums/description/) · [LeetCode #4051](https://leetcode.com/problems/count-subarrays-with-distant-sums/description/)。
