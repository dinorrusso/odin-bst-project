//bst.js
import {Node} from './node.js';
import {Tree} from './tree.js';

// provided pretty print function 
const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
    
  };
 
/// testing various 
let testTree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
testTree.insert(99);
testTree.insert(2);
prettyPrint(testTree.root);
console.log('^------------ after insert 99 & 2 -------------------^');
testTree.deleteItem(9);
prettyPrint(testTree.root);
console.log('^------------- after delete 9 -----------------------^');
console.log("findMin() =>",testTree.root.findMin());
console.log("Node resulting from find(5) => ", testTree.find(5).toStr());
console.log('------------------starting levelOrderForEach test--------');
testTree.levelOrderForEach(element =>{
  console.log("(", element.data, ")");
});
console.log('------------------starting inOrderForEach test--------');
//left, print, right
testTree.inOrderForEach(element =>{
  console.log("(", element.data, ")");
});
console.log('------------------starting preOrderForEach test--------');
//callback, left, right
testTree.preOrderForEach(element =>{
  console.log("(", element.data, ")");
});
prettyPrint(testTree.root);
console.log('------------------starting postOrderForEach test--------');
//callback, left, right
testTree.postOrderForEach(element =>{
  console.log("(", element.data, ")");
});
prettyPrint(testTree.root);
console.log('------------------starting testing for balance --------');
console.log("testTree.isBalanced(testTree.root):", testTree.root.isBalanced(testTree.root));
//it is not balanced

//here's another unbalnced tree
let unbalancedTree = new Tree([1]);
unbalancedTree.insert(2);
unbalancedTree.insert(3);
unbalancedTree.insert(4);
unbalancedTree.insert(5);
prettyPrint(unbalancedTree.root);

console.log("unbalancedTree.isBalanced(unbalancedTree.root):", unbalancedTree.root.isBalanced(unbalancedTree.root));
console.log('------------------starting testing rebalance --------');
testTree.rebalance();
prettyPrint(testTree.root);
console.log("testTree.isBalanced(testTree.root) after rebalance:", testTree.root.isBalanced(testTree.root));
//balance is now true
unbalancedTree.rebalance();
prettyPrint(unbalancedTree.root);
console.log("unbalancedTree.isBalanced(unbalancedTree.root) after rebalance:", unbalancedTree.root.isBalanced(unbalancedTree.root));
//balance is now true