# [2649. 嵌套数组生成器 (Nested Array Generator)](https://leetcode.cn/problems/nested-array-generator/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/nested-array-generator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nested-array-generator/description/) | 源码：[JavaScript](./2649%20Nested%20Array%20Generator.js)

## 题目描述

<p>现给定一个整数的 <strong>多维数组</strong> ，请你返回一个生成器对象，按照&nbsp;<strong>中序遍历</strong> 的顺序逐个生成整数。</p>

<p><strong>多维数组</strong> 是一个递归数据结构，包含整数和其他 <strong>多维数组</strong>。</p>

<p><strong>中序遍历</strong> 是从左到右遍历每个数组，在遇到任何整数时生成它，遇到任何数组时递归应用 <strong>中序遍历</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>arr = [[[6]],[1,3],[]]
<b>输出：</b>[6,1,3]
<strong>解释：</strong>
const generator = inorderTraversal(arr);
generator.next().value; // 6
generator.next().value; // 1
generator.next().value; // 3
generator.next().done; // true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>arr = []
<b>输出：</b>[]
<b>解释：</b>输入的多维数组没有任何参数，所以生成器不需要生成任何值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= arr.flat().length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= arr.flat()[i]&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>maxNestingDepth &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要按中序（先序扁平）依次给出嵌套数组中的数字。一次性 `flat` 会失去惰性。嵌套深度有限，递归 `yield*` 即可把子生成器接上。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Nested numbers must appear in flattened inorder, lazily. A one-shot `flat` loses laziness. Bounded depth lets `yield*` splice recursive generators.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 inorderTraversal(arr)"]) --> A["遍历当前层级数组每个元素 e"]
    A --> B{"Array.isArray(e) 为真?"}
    B -->|"是"| C["执行 yield* 递归委托子数组生成器"]
    B -->|"否"| D["直接 yield e 产出叶子元素"]
    C --> E{"当前层还有剩余元素?"}
    D --> E
    E -->|"是"| A
    E -->|"否"| Z(["当前生成器迭代结束"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2649 Nested Array Generator.js](./2649%20Nested%20Array%20Generator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nested-array-generator/description/
 */

/**
 * @param {Array} arr
 * @return {Generator}
 */
function* inorderTraversal(arr) {
    for (const e of arr){
        if (Array.isArray(e)) {
            yield* inorderTraversal(e);
        } else {
            yield e;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2649](https://leetcode.cn/problems/nested-array-generator/description/) · [LeetCode #2649](https://leetcode.com/problems/nested-array-generator/description/)。
