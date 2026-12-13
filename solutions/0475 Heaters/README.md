# [475. 供暖器 (Heaters)](https://leetcode.cn/problems/heaters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/heaters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/heaters/description/) · [源码文件](./475%20Heaters.js)

## 题目描述

<p>冬季已经来临。&nbsp;你的任务是设计一个有固定加热半径的供暖器向所有房屋供暖。</p>

<p>在加热器的加热半径范围内的每个房屋都可以获得供暖。</p>

<p>现在，给出位于一条水平线上的房屋&nbsp;<code>houses</code> 和供暖器&nbsp;<code>heaters</code> 的位置，请你找出并返回可以覆盖所有房屋的最小加热半径。</p>

<p><b>注意</b>：所有供暖器 <code>heaters</code> 都遵循你的半径标准，加热的半径也一样。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> houses = [1,2,3], heaters = [2]
<strong>输出:</strong> 1
<strong>解释:</strong> 仅在位置 2 上有一个供暖器。如果我们将加热半径设为 1，那么所有房屋就都能得到供暖。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> houses = [1,2,3,4], heaters = [1,4]
<strong>输出:</strong> 1
<strong>解释:</strong> 在位置 1, 4 上有两个供暖器。我们需要将加热半径设为 1，这样所有房屋就都能得到供暖。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>houses = [1,5], heaters = [2]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= houses.length, heaters.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= houses[i], heaters[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 加热器覆盖半径要覆盖所有房子，求最小半径。枚举半径再检查， $n$ 与坐标都大，但可行性关于半径单调。
>
> 排序后二分半径 $r$：双指针让每个加热器覆盖 $[h-r,h+r]$，房子落在左侧则失败，落在右侧则换下一个加热器。
>
> 房子与加热器都有序，指针只前进，一次检查是线性的。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Heaters must cover every house; we want the smallest common radius. Trying every radius is huge, yet feasibility grows with the radius.
>
> Sort both arrays and binary-search $r$. A two-pointer check lets each heater cover $[h-r,h+r]$: a house to the left fails, a house to the right needs the next heater.
>
> Both sequences are sorted, so the pointers only move forward and one check is linear.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入房屋位置 houses 与供暖器位置 heaters"]) --> A["将 houses 与 heaters 分别升序排序"]
    A --> B["初始化半径 radius = 0 与供暖器指针 j = 0"]
    B --> C["遍历每座房屋位置 house"]
    C --> D{"下一个供暖器距当前房屋更近或相等?"}
    D -->|"是"| E["供暖器指针 j 右移一位"]
    D -->|"否"| F["更新 radius = max(radius, |heaters[j] - house|)"]
    E --> D
    F --> C
    C -->|"遍历结束"| Z(["返回最小供暖半径 radius"])
```

## 代码实现 / Implementation

> 源码：[475 Heaters.js](./475%20Heaters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/heaters/description/
 */

/**
 * @param {number[]} houses
 * @param {number[]} heaters
 * @return {number}
 */
var findRadius = function (houses, heaters) {
  houses.sort((a, b) => a - b);
  heaters.sort((a, b) => a - b);
  let radius = 0, j = 0;
  for (const house of houses) {
    while (j + 1 < heaters.length && Math.abs(heaters[j + 1] - house) <= Math.abs(heaters[j] - house)) j++;
    radius = Math.max(radius, Math.abs(heaters[j] - house));
  }
  return radius;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #475](https://leetcode.cn/problems/heaters/description/) · [LeetCode #475](https://leetcode.com/problems/heaters/description/)。
