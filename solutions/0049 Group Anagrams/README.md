# [49. 字母异位词分组 (Group Anagrams)](https://leetcode.cn/problems/group-anagrams/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/group-anagrams/description/) · [LeetCode 英文题面](https://leetcode.com/problems/group-anagrams/description/) · [源码文件](./49%20Group%20Anagrams.js)

## 题目描述

<p>给你一个字符串数组，请你将 <span data-keyword="anagram">字母异位词</span> 组合在一起。可以按任意顺序返回结果列表。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> strs = ["eat", "tea", "tan", "ate", "nat", "bat"]</p>

<p><strong>输出: </strong>[["bat"],["nat","tan"],["ate","eat","tea"]]</p>

<p><strong>解释：</strong></p>

<ul>
	<li>在 strs 中没有字符串可以通过重新排列来形成 <code>"bat"</code>。</li>
	<li>字符串 <code>"nat"</code> 和 <code>"tan"</code> 是字母异位词，因为它们可以重新排列以形成彼此。</li>
	<li>字符串 <code>"ate"</code>&nbsp;，<code>"eat"</code>&nbsp;和 <code>"tea"</code> 是字母异位词，因为它们可以重新排列以形成彼此。</li>
</ul>
</div>

<p><strong>示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> strs = [""]</p>

<p><strong>输出: </strong>[[""]]</p>
</div>

<p><strong>示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> strs = ["a"]</p>

<p><strong>输出: </strong>[["a"]]</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= strs[i].length &lt;= 100</code></li>
	<li><code>strs[i]</code>&nbsp;仅包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 若两两判断是否字母异位，即使对每个串先排序再比较，时间仍为 $O(n^2k \log k)$。 $n \le 10^4$、 $k \le 100$，平方比较容易超时。
>
> 一组异位词排序后得到同一个串，该串可以作为分组的键，不必再成对比较。
>
> 因此以排序后的字符串为键、原串列表为值，扫一遍放入哈希表。同一键自然聚到一起。

1. 遍历字符串，对每个字符串按照**字符字典序**排序，得到一个新的字符串。
2. 以新字符串为 `key`，`[str]` 为 `value`，存入哈希表当中（`HashMap<String, List<String>>`）。
3. 后续遍历得到相同 `key` 时，将其加入到对应的 `value` 当中即可。

以 `strs = ["eat", "tea", "tan", "ate", "nat", "bat"]` 为例，遍历结束时，哈希表的状况：

| key     | value                   |
| ------- | ----------------------- |
| `"aet"` | `["eat", "tea", "ate"]` |
| `"ant"` | `["tan", "nat"] `       |
| `"abt"` | `["bat"] `              |

最后返回哈希表的 `value` 列表即可。

时间复杂度 $O(nk \log k)$。其中 $n$ 和 $k$ 分别是字符串数组的长度和字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The first idea is pairwise anagram checks: sort each string and compare. Correct, but $n \le 10^4$ and $k \le 100$ make $O(n^2k \log k)$ too slow.
>
> Pairwise comparison is the bottleneck. Anagrams share one sorted form — that string is the group id.
>
> Use the sorted string as key and a list of originals as value. One pass into a hash table clusters them; no pairwise matching.

1. Traverse the string array, sort each string in **character dictionary order** to get a new string.
2. Use the new string as `key` and `[str]` as `value`, and store them in the hash table (`HashMap<String, List<String>>`).
3. When encountering the same `key` during subsequent traversal, add it to the corresponding `value`.

Take `strs = ["eat", "tea", "tan", "ate", "nat", "bat"]` as an example. At the end of the traversal, the state of the hash table is:

| key     | value                   |
| ------- | ----------------------- |
| `"aet"` | `["eat", "tea", "ate"]` |
| `"ant"` | `["tan", "nat"] `       |
| `"abt"` | `["bat"] `              |

Finally, return the `value` list of the hash table.

The time complexity is $O(nk \log k)$, where $n$ and $k$ are the lengths of the string array and the maximum length of the string, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["初始化哈希表 groups"]
    A --> B["遍历每个字符串 str"]
    B --> C["按字符排序或统计 26 字母频次生成键 key"]
    C --> D["将 str 追加到 groups[key] 列表中"]
    D --> E{"仍有未处理字符串?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 groups 所有分组"])
```

## 代码实现 / Implementation

> 源码：[49 Group Anagrams.js](./49%20Group%20Anagrams.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/group-anagrams/description/
 */

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {
  const groups = new Map();
  for (const str of strs) {
    const count = new Array(26).fill(0);
    for (let i = 0; i < str.length; i++) count[str.charCodeAt(i) - 97]++;
    const key = count.join(',');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(str);
  }
  return [...groups.values()];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #49](https://leetcode.cn/problems/group-anagrams/description/) · [LeetCode #49](https://leetcode.com/problems/group-anagrams/description/)。
