# [3526. 带子数组反转的区间异或查询 (Range XOR Queries with Subarray Reversals) 🔒](https://leetcode.cn/problems/range-xor-queries-with-subarray-reversals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`二叉搜索树`、`数组`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/range-xor-queries-with-subarray-reversals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/description/) · [源码文件](./3526%20Range%20XOR%20Queries%20with%20Subarray%20Reversals.js)

## 题目描述

<p data-end="207" data-start="54">给定一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code data-end="91" data-start="85">nums</code>&nbsp;和一个长度为&nbsp;<code>q</code>&nbsp;的二维整数数组&nbsp;<code data-end="138" data-start="129">queries</code>，其中的每个查询是以下三种类型之一：</p>

<ol data-end="563" data-start="209">
	<li data-end="288" data-start="209">
	<p data-end="288" data-start="212"><strong data-end="222" data-start="212">更新</strong>：<code data-end="256" data-start="224">queries[i] = [1, index, value]</code><br data-end="259" data-start="256" />
	赋值&nbsp;<code data-end="287" data-start="266">nums[index] = value</code>。</p>
	</li>
	<li data-end="450" data-start="290">
	<p data-end="450" data-start="293"><b>范围异或查询</b>：<code data-end="345" data-start="314">queries[i] = [2, left, right]</code><br data-end="348" data-start="345" />
	计算 <span data-keyword="subarray">子数组</span> 中所有元素的按位异或 <code data-end="425" data-start="407">nums[left...right]</code>，并记录结果。</p>
	</li>
	<li data-end="563" data-start="452">
	<p data-end="563" data-start="455"><b>反转 <span data-keyword="subarray">子数组</span></b>：<code data-end="508" data-start="477">queries[i] = [3, left, right]</code><br data-end="511" data-start="508" />
	原地反转&nbsp;<code data-end="553" data-start="535">nums[left...right]</code>&nbsp;子数组。</p>
	</li>
</ol>

<p data-end="658" data-start="565">按照遇到的顺序返回所有范围异或查询的结果数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,5], queries = [[2,1,3],[1,2,10],[3,0,4],[2,0,4]]</span></p>

<p><span class="example-io"><b>输出：</b>[5,8]</span></p>

<p><strong>解释：</strong></p>

<ul data-end="1371" data-start="1014">
	<li data-end="1098" data-start="1014">
	<p data-end="1098" data-start="1016"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1028" data-start="1016"> 1：</strong><code data-end="1040" data-start="1029">[2, 1, 3]</code> – 计算&nbsp;<code data-end="1078" data-start="1067">[2, 3, 4]</code> 子数组的异或和，结果为 5。</p>
	</li>
	<li data-end="1198" data-start="1099">
	<p data-end="1198" data-start="1101"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1113" data-start="1101"> 2：</strong><code data-end="1126" data-start="1114">[1, 2, 10]</code> – 将&nbsp;<code data-end="1145" data-start="1136">nums[2]</code>&nbsp;更新为 10，数组更新为&nbsp;<code data-end="1197" data-start="1179">[1, 2, 10, 4, 5]</code>。</p>
	</li>
	<li data-end="1279" data-start="1199">
	<p data-end="1279" data-start="1201"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1213" data-start="1201"> 3：</strong><code data-end="1225" data-start="1214">[3, 0, 4]</code> – 反转整个数组，得到&nbsp;<code data-end="1278" data-start="1260">[5, 4, 10, 2, 1]</code>。</p>
	</li>
	<li data-end="1371" data-start="1280">
	<p data-end="1371" data-start="1282"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1294" data-start="1282"> 4：</strong><code data-end="1306" data-start="1295">[2, 0, 4]</code> – 计算&nbsp;<code data-end="1351" data-start="1333">[5, 4, 10, 2, 1]</code> 子数组的异或和，结果为 8。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [7,8,9], queries = [[1,0,3],[2,0,2],[3,1,2]]</span></p>

<p><strong>输出：</strong><span class="example-io">[2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li data-end="1621" data-start="1531">
	<p data-end="1621" data-start="1533"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1545" data-start="1533"> 1：</strong><code data-end="1557" data-start="1546">[1, 0, 3]</code> – 将&nbsp;<code data-end="1576" data-start="1567">nums[0]</code>&nbsp;更新为 3，数组更新为&nbsp;<code data-end="1620" data-start="1609">[3, 8, 9]</code>。</p>
	</li>
	<li data-end="1706" data-start="1622">
	<p data-end="1706" data-start="1624"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1636" data-start="1624"> 2：</strong><code data-end="1648" data-start="1637">[2, 0, 2]</code> – 计算 <code data-end="1686" data-start="1675">[3, 8, 9]</code>&nbsp;子数组的异或和，结果为 2。</p>
	</li>
	<li data-end="1827" data-start="1707">
	<p data-end="1827" data-start="1709"><strong data-end="1028" data-start="1016">查询</strong><strong data-end="1721" data-start="1709"> 3：</strong><code data-end="1733" data-start="1722">[3, 1, 2]</code> – 反转子数组 <code data-end="1765" data-start="1757">[8, 9]</code>，得到&nbsp;<code data-end="1781" data-start="1773">[9, 8]</code>。</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="173" data-start="92"><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li data-end="257" data-start="176"><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li data-end="341" data-start="260"><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li data-end="425" data-start="344"><code>queries[i].length == 3​</code></li>
	<li data-end="513" data-start="428"><code>queries[i][0] ∈ {1, 2, 3}​</code></li>
	<li data-end="601" data-start="516">如果&nbsp;<code>queries[i][0] == 1</code>:<code>​</code>
	<ul>
		<li data-end="691" data-start="606"><code>0 &lt;= index &lt; nums.length​</code></li>
		<li data-end="781" data-start="696"><code>0 &lt;= value &lt;= 10<sup>9</sup></code></li>
	</ul>
	</li>
	<li>如果&nbsp;<code>queries[i][0] == 2</code> 或&nbsp;<code>queries[i][0] == 3</code>：
	<ul>
		<li data-end="959" data-start="874"><code>0 &lt;= left &lt;= right &lt; nums.length​</code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需同时支持单点赋值、区间异或与区间翻转， $n$、 $q \le 10^5$。朴素数组无法同时把翻转与异或做到对数时间。
>
> 平衡树（如 FHQ Treap）按序列建树：结点存值与子树异或，翻转打懒标记并交换左右子树。区间操作即分裂、标记、合并。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need point assignment, range XOR, and range reverse at $n,q \le 10^5$. A plain array cannot do reverse and XOR in logarithmic time together.
>
> Build a balanced tree (FHQ Treap) on the sequence. Each node stores its value and the XOR of its subtree; reverse is a lazy swap of children. Split, tag, and merge implement the three operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与操作 queries"]) --> A["按序列下标建立无旋 Treap 平衡树"]
    A --> B["节点维护子树异或和与翻转懒标记"]
    B --> C{"查询操作类型?"}
    C -->|"单点赋值"| D["分裂定位节点改值并合并维护异或"]
    C -->|"区间异或"| E["分裂出区间树直接读取子树异或和"]
    C -->|"区间翻转"| F["对区间子树根打翻转懒标记后合并"]
    D --> Z(["输出全部区间异或结果"])
    E --> Z
    F --> Z
```

## 代码实现 / Implementation

> 源码：[3526 Range XOR Queries with Subarray Reversals.js](./3526%20Range%20XOR%20Queries%20with%20Subarray%20Reversals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/description/
 */

var getResults = function(nums, queries) {
  const n = nums.length;
  const val = new Int32Array(n + 1);
  const xorSum = new Int32Array(n + 1);
  const prior = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1);
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const rev = new Uint8Array(n + 1);

  let seed = 2463534242;
  const nextRand = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed;
  };

  const pull = (t) => {
    if (t) {
      sz[t] = 1 + sz[left[t]] + sz[right[t]];
      xorSum[t] = val[t] ^ xorSum[left[t]] ^ xorSum[right[t]];
    }
  };

  const push = (t) => {
    if (t && rev[t]) {
      rev[t] = 0;
      const tmp = left[t];
      left[t] = right[t];
      right[t] = tmp;
      if (left[t]) rev[left[t]] ^= 1;
      if (right[t]) rev[right[t]] ^= 1;
    }
  };

  const heapify = (t) => {
    while (t) {
      let mx = t;
      const l = left[t];
      const r = right[t];
      if (l && prior[l] > prior[mx]) mx = l;
      if (r && prior[r] > prior[mx]) mx = r;
      if (mx === t) break;
      const tmp = prior[t];
      prior[t] = prior[mx];
      prior[mx] = tmp;
      t = mx;
    }
  };

  const build = (lo, hi) => {
    if (lo > hi) return 0;
    const mid = (lo + hi) >> 1;
    const id = mid + 1;
    val[id] = nums[mid];
    xorSum[id] = nums[mid];
    prior[id] = nextRand();
    sz[id] = 1;
    left[id] = build(lo, mid - 1);
    right[id] = build(mid + 1, hi);
    heapify(id);
    pull(id);
    return id;
  };

  const merge = (a, b) => {
    if (!a || !b) return a || b;
    if (prior[a] > prior[b]) {
      push(a);
      right[a] = merge(right[a], b);
      pull(a);
      return a;
    }
    push(b);
    left[b] = merge(a, left[b]);
    pull(b);
    return b;
  };

  const split = (t, k) => {
    if (!t) return [0, 0];
    push(t);
    const ls = sz[left[t]];
    if (k <= ls) {
      const [a, b] = split(left[t], k);
      left[t] = b;
      pull(t);
      return [a, t];
    }
    const [a, b] = split(right[t], k - ls - 1);
    right[t] = a;
    pull(t);
    return [t, b];
  };

  let root = build(0, n - 1);
  const res = [];
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    if (q[0] === 1) {
      const [t1, t23] = split(root, q[1]);
      const [t2, t3] = split(t23, 1);
      val[t2] = q[2];
      pull(t2);
      root = merge(merge(t1, t2), t3);
    } else if (q[0] === 2) {
      const [t1, t23] = split(root, q[1]);
      const [t2, t3] = split(t23, q[2] - q[1] + 1);
      res.push(xorSum[t2]);
      root = merge(merge(t1, t2), t3);
    } else {
      const [t1, t23] = split(root, q[1]);
      const [t2, t3] = split(t23, q[2] - q[1] + 1);
      if (t2) rev[t2] ^= 1;
      root = merge(merge(t1, t2), t3);
    }
  }
  return res;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3526](https://leetcode.cn/problems/range-xor-queries-with-subarray-reversals/description/) · [LeetCode #3526](https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/description/)。
