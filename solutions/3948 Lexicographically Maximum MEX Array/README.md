# [3948. 字典序最大的 MEX 数组 (Lexicographically Maximum MEX Array)](https://leetcode.cn/problems/lexicographically-maximum-mex-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`队列`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-maximum-mex-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-maximum-mex-array/description/) · [源码文件](./3948%20Lexicographically%20Maximum%20MEX%20Array.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你需要构造一个数组 <code>result</code>，具体做法是重复执行以下操作，直到 <code>nums</code> 变为空：</p>

<ul>
	<li>选择一个整数 <code>k</code>，满足 <code>1 &lt;= k &lt;= len(nums)</code>。</li>
	<li>计算 <code>nums</code> 的前 <code>k</code> 个元素的 <strong>MEX</strong>。</li>
	<li>将这个 <strong>MEX</strong> 附加到 <code>result</code>。</li>
	<li>从 <code>nums</code> 中移除前 <code>k</code> 个元素。</li>
</ul>

<p>返回执行这些操作后能得到的&nbsp;<strong>字典序最大&nbsp;</strong>的数组 <code>result</code>。</p>

<p>数组的 <strong>MEX</strong> 是指数组中不包含的&nbsp;<strong>最小非负&nbsp;</strong>整数。</p>

<p>如果两个数组 <code>a</code> 和 <code>b</code> 在第一个不同的下标处，数组 <code>a</code> 的元素大于数组 <code>b</code> 的对应元素，则数组 <code>a</code> <strong>字典序大于&nbsp;</strong>数组 <code>b</code>。如果前 <code>min(a.length, b.length)</code> 个元素都相同，那么较长的数组是&nbsp;<strong>字典序更大&nbsp;</strong>的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>取前 <code>k = 2</code> 个元素 <code>[0, 1]</code>，其 MEX = 2。当前 <code>result = [2]</code>。</li>
	<li>剩余数组 <code>[0]</code> 的 MEX = 1。因此，最终的 <code>result = [2, 1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>取前 <code>k = 3</code> 个元素 <code>[1, 0, 2]</code>，其 MEX = 3。</li>
	<li><code><span class="example-io">nums</span></code> 现在为空。因此，最终的 <code>result = [3]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>取 <code>k = 1</code>，第一个元素 <code>[3]</code> 的 MEX = 0。当前 <code>result = [0]</code>。</li>
	<li>剩余数组 <code>[1]</code> 的 MEX = 0。因此，最终的 <code>result = [0, 0]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次取前缀 MEX 并切掉该前缀， $n\le 10^5$，不能对每个可能的 $k$ 重算 MEX。字典序最大意味着应尽早切出尽可能大的 MEX，即第一次让某个小整数缺失时就切。
>
> 用出现次数维护当前窗口的 MEX，一旦 MEX 无法再靠向右延伸而增大（或继续延伸会把已有 MEX 变小），就在该处切开。重复直至数组空。
>
> 仓库中该题尚无实现代码，思考止于「贪心尽早输出当前能达到的最大 MEX」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each step takes a prefix MEX and drops that prefix. $n\le 10^5$, so we cannot recompute the MEX for every $k$. Lexicographic maximality wants the largest possible MEX as early as possible, i.e. cut as soon as the MEX would stop growing.
>
> Maintain occurrence counts and the window MEX; cut when extending can no longer increase it (or would decrease it). Repeat until the array is empty.
>
> This directory has no implemented solution yet; the walkthrough stops at that greedy cut.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["逆序扫描预处理每个后缀的全局 MEX"]
    A --> B["从左到右贪心确定当前段目标 targetMex"]
    B --> C["向右扫描并用标记数组集齐 0 到 targetMex-1"]
    C --> D["集齐后立即切分并追加 targetMex 到答案"]
    D --> B
    B -->|"到达末尾"| Z(["返回字典序最大 MEX 数组"])
```

## 代码实现 / Implementation

> 源码：[3948 Lexicographically Maximum MEX Array.js](./3948%20Lexicographically%20Maximum%20MEX%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-maximum-mex-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maximumMEX = function(nums) {
  const n = nums.length;
  let ver = 0;
  const lookup = new Int32Array(n).fill(-1);
  const suffix = new Int32Array(n);

  let mex = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (nums[i] < n) lookup[nums[i]] = ver;
    while (mex < n && lookup[mex] === ver) mex++;
    suffix[i] = mex;
  }

  const result = [];
  ver++;
  mex = 0;
  let j = 0;
  for (let i = 0; i < n; i++) {
    if (suffix[j] === 0) break;
    if (nums[i] < n) lookup[nums[i]] = ver;
    while (mex < n && lookup[mex] === ver) mex++;
    if (mex === suffix[j]) {
      result.push(mex);
      ver++;
      mex = 0;
      j = i + 1;
    }
  }
  while (j < n) {
    result.push(0);
    j++;
  }
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3948](https://leetcode.cn/problems/lexicographically-maximum-mex-array/description/) · [LeetCode #3948](https://leetcode.com/problems/lexicographically-maximum-mex-array/description/)。
