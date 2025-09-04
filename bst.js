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