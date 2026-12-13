# [159. 至多包含两个不同字符的最长子串 (Longest Substring with At Most Two Distinct Characters) 🔒](https://leetcode.cn/problems/longest-substring-with-at-most-two-distinct-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-substring-with-at-most-two-distinct-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/description/) · [源码文件](./159%20Longest%20Substring%20with%20At%20Most%20Two%20Distinct%20Characters.js)

## 题目描述

给你一个字符串 <code>s</code> ，请你找出&nbsp;<strong>至多&nbsp;</strong>包含 <strong>两个不同字符</strong> 的最长<span data-keyword="substring">子串</span>，并返回该子串的长度。
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "eceba"
<strong>输出：</strong>3
<strong>解释：</strong>满足题目要求的子串是 "ece" ，长度为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ccaabbb"
<strong>输出：</strong>5
<strong>解释：</strong>满足题目要求的子串是 "aabbb" ，长度为 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 滑动窗口

> **思考**
>
> 求最多含两种字符的最长子串。 $n\le 10^5$，枚举左右端点是 $O(n^2)$。种类数随右端点增加、随左端点减少，具有单调性。右指针纳入字符并计数，种类超过 $2$ 就移动左指针丢掉字符，窗口合法时更新最大长度。

我们维护一个哈希表 `cnt` 记录当前滑动窗口中各个字符出现的次数，如果哈希表中的键值对个数超过 $2$，则说明当前滑动窗口中包含了超过 $2$ 个不同的字符，此时需要移动左指针 `j`，直到哈希表中的键值对个数不超过 $2$ 为止，然后更新窗口的最大长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Longest substring with at most two distinct characters. $n\le 10^5$, so enumerating endpoints is $O(n^2)$. The distinct count grows with the right end and shrinks with the left. Extend right while counting; when there are more than two kinds, move left. Update the answer on a valid window.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化哈希表 map, start = 0, best = 0"]
    A --> B["右指针 end 纳入 s[end] 并加 1 计数"]
    B --> C{"map 不同字符数大于 2?"}
    C -->|"是"| D["左指针 start 移出字符, 归零则删键"]
    D --> C
    C -->|"否"| E["用 end - start + 1 更新 best"]
    E --> F{"end 是否扫完字符串?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最长子串长度 best"])
```

## 代码实现 / Implementation

> 源码：[159 Longest Substring with At Most Two Distinct Characters.js](./159%20Longest%20Substring%20with%20At%20Most%20Two%20Distinct%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstringTwoDistinct = function(s) {
  const map = new Map();
  let maxLength = 0;
  let start = 0;

  for (let end = 0; end < s.length; end++) {
    map.set(s[end], (map.get(s[end]) || 0) + 1);

    while (map.size > 2) {
      map.set(s[start], map.get(s[start]) - 1);
      if (map.get(s[start]) === 0) {
        map.delete(s[start]);
      }
      start++;
    }

    maxLength = Math.max(maxLength, end - start + 1);
  }

  return maxLength;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #159](https://leetcode.cn/problems/longest-substring-with-at-most-two-distinct-characters/description/) · [LeetCode #159](https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/description/)。
