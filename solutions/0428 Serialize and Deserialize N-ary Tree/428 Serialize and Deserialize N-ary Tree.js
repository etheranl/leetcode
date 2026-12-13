/**
 * @desc see:https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

class Codec {
  constructor() {}

  serialize = function(root) {
    if (!root) return '';
    const result = [];

    function serializeNode(node) {
      result.push(node.val);
      result.push(node.children.length);
      for (const child of node.children) {
        serializeNode(child);
      }
    }

    serializeNode(root);
    return result.join(',');
  };

  deserialize = function(data) {
    if (!data) return null;
    const values = data.split(',').map(Number);
    let index = 0;

    function deserializeNode() {
      const val = values[index++];
      const childCount = values[index++];
      const children = [];
      for (let i = 0; i < childCount; i++) {
        children.push(deserializeNode());
      }
      return new _Node(val, children);
    }

    return deserializeNode();
  };
}
