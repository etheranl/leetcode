# [2794. 从两个数组中创建对象 (Create Object from Two Arrays) 🔒](https://leetcode.cn/problems/create-object-from-two-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/create-object-from-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-object-from-two-arrays/description/) | 源码：[JavaScript](./2794%20Create%20Object%20from%20Two%20Arrays.js)

## 题目描述

<p>给定两个数组 <code>keysArr </code>和 <code>valuesArr</code>，返回一个新的对象 <code>obj</code>。<code>obj</code> 中的每个键值对都来自 <code>keysArr[i]</code> 和 <code>valuesArr[i]</code>。</p>

<p>如果前面的索引中存在重复的键，则应该跳过该键值对。换句话说，只有第一次出现的键会被添加到对象中。</p>

<p>如果键不是字符串，则应通过调用 <code>String()</code> 方法将其转换为字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>keysArr = ["a", "b", "c"], valuesArr = [1, 2, 3]
<b>输出：</b>{"a": 1, "b": 2, "c": 3}
<b>解释：</b>键 "a"、"b" 和 "c" 分别与值 1、2 和 3 配对。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>keysArr = ["1", 1, false], valuesArr = [4, 5, 6]
<b>输出：</b>{"1": 4, "false": 6}
<b>解释：</b>首先，将 arr1 中的所有元素转换为字符串。我们可以看到有两个 "1" 的出现。使用第一次出现 "1" 的关联值：4。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>keysArr = [], valuesArr = []
<b>输出：</b>{}
<b>解释：</b>没有键，因此返回一个空对象。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>keysArr</code> 和 <code>valuesArr</code> 都是有效的 JSON 数组</li>
	<li><code>2 &lt;= JSON.stringify(keysArr).length,&nbsp;JSON.stringify(valuesArr).length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>keysArr.length === valuesArr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 用 $\textit{keysArr}$ 与 $\textit{valuesArr}$ 组对象，键转为字符串，重复键保留首次。直接 $\textit{Object}.\textit{fromEntries}$ 会让后者覆盖前者。
>
> 按下落下标：键字符串化后，仅当对象上尚不存在该键时写入对应值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Build an object from parallel key and value arrays, stringify keys, and keep the first value on a duplicate. $\textit{Object}.\textit{fromEntries}$ would let a later pair overwrite.
>
> Walk the indices: stringify the key and write the value only when the object does not already have that key.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 keysArr 与 valuesArr"]) --> A["初始化空对象 ans，遍历下标 i"]
    A --> B["将 keysArr[i] 转为字符串键 k"]
    B --> C{"ans 自身是否已拥有键 k?"}
    C -->|"是"| D["跳过不覆盖（保留首次出现）"]
    C -->|"否"| E["写入 ans[k] = valuesArr[i]"]
    D --> F{"是否遍历完数组?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回构建好的对象 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2794 Create Object from Two Arrays.js](./2794%20Create%20Object%20from%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-object-from-two-arrays/description/
 */

/**
 * @param {Array} keysArr
 * @param {Array} valuesArr
 * @return {Object}
 */
var createObject = function (keysArr, valuesArr) {
    const ans = {};
    for (let i = 0; i < keysArr.length; ++i) {
        const k = keysArr[i] + '';
        if (Object.prototype.hasOwnProperty.call(ans, k)) {
            continue;
        }
        set(ans, k, valuesArr[i]);
    }
    return ans;
};

function set(target, key, value) {
    Object.defineProperty(target, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true,
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2794](https://leetcode.cn/problems/create-object-from-two-arrays/description/) · [LeetCode #2794](https://leetcode.com/problems/create-object-from-two-arrays/description/)。
