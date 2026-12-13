# [2796. 重复字符串 (Repeat String) 🔒](https://leetcode.cn/problems/repeat-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/repeat-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/repeat-string/description/) | 源码：[JavaScript](./2796%20Repeat%20String.js)

## 题目描述

<p>编写代码实现字符串方法 <code>string.replicate(x)</code> ，它将返回重复的字符串 <code>x</code> 次。</p>

<p>请尝试在不使用内置方法 <code>string.repeat</code> 的情况下实现它。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>str = "hello", times = 2
<b>输出：</b>"hellohello"
<b>解释：</b>"hello" 被重复了 2 次
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>str = "code", times = 3
<b>输出：</b>codecodecode"
<b>解释：</b> "code" 被重复了 3 次
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>str = "js", times = 1
<b>输出：</b>"js"
<b>解释：</b>"js" 被重复了 1 次
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= times &lt;=&nbsp;10<sup>5</sup></code></li>
	<li><code>1 &lt;= str.length &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶</strong>：为了简化分析，让我们假设连接字符串是一个常数时间操作 <code>O(1)</code>。考虑到这个假设，您能编写时间复杂度为 <code>O(log n)</code>&nbsp;的算法吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 给字符串原型增加重复 $\textit{times}$ 次的方法。循环拼接在 $\textit{times}$ 较大时反复分配中间串。
>
> 用 $\textit{times}$ 个当前字符串填入数组再 $\textit{join}$，一次分配即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Add a method that repeats the string $\textit{times}$ times. Looping concatenation allocates intermediate strings.
>
> Fill an array with $\textit{times}$ copies of $\textit{this}$ and $\textit{join}$ them in one allocation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用字符串的 replicate(times)"]) --> A["创建长度为 times 的新数组"]
    A --> B["使用 fill(this) 将原串填入所有槽位"]
    B --> C["调用 join('') 一次性合并所有槽位"]
    C --> Z(["返回重复 times 次的新字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2796 Repeat String.js](./2796%20Repeat%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/repeat-string/description/
 */

String.prototype.replicate = function (times) {
    return Array(times).fill(this).join('');
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2796](https://leetcode.cn/problems/repeat-string/description/) · [LeetCode #2796](https://leetcode.com/problems/repeat-string/description/)。
