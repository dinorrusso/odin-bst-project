//tree.js
import {Node} from './node.js';
//implementation of a bst that stores numeric values for simplicity
export class Tree {
  root;
  constructor(dataArr){
    //assumes array of numeric values
    //sort the array and remove dups
    const deDuped = [...new Set(dataArr)];
    deDuped.sort((a,b) => a - b); //sort ascending
    this.root = this.buildTree(deDuped, 0, deDuped.length - 1 );
  }

  // buildTree
  buildTree(arr, start, end){
    //arr is assumed to be sorted and deduped
    // console.log(arr);
    // console.log("start: ", start, "end: ", end);
    //base case
    if(start > end ){
      return null;
    }

    // console.log("start: ", start, "end: ", end);
    //set the root of current subtree using midpoint
    const midPoint = Math.floor((start + end) / 2);
    //set root of subtree
    const node = new Node(arr[midPoint]);

    //recursively build left and right subtrees
    node.left = this.buildTree(arr, start, midPoint-1);
    node.right = this.buildTree(arr, midPoint + 1, end);
    return node;
  }
  //rebalance - uses inorder traversal to create a new array to use for build
  rebalance(){
    const newArr = []; 
    this.inOrderForEach(element => newArr.push(element.data));
    console.log(newArr);
    this.root = this.buildTree(newArr, 0, newArr.length - 1 );
  }
  //insert
  insert(data){
    if (this.root)
      this.root.insert(data);
    else
      this.root = new Node(data);
  }
   //delete
  deleteItem(data){
    if(this.root)
      this.root.delete(data);
  }
  //find
  find(data){
    if(this.root)
      return this.root.find(data);
    return null;
  }
  //height of tree
  getHeight(){
    if(this.root == null)
      return 0;
    return this.root.height(this.root);
  }
  //height(value)
  //function that returns the height of the node containing the given data value. Height is defined as the number of edges in the longest path from that node to a leaf node. If the value is not found in the tree, the function will return null.
  height(data){
    const foundNode = this.root.find(data);
    if(foundNode == null)
      return null;
    return foundNode.height(foundNode);
  }
  //depth(value)
  //function that returns the depth of the node containing the given value. Depth is defined as the number of edges in the path from that node to the root node. If the value is not found in the tree, the function should return null.
  depth(data){
    const foundNode = this.root.find(data);
    if(foundNode == null)
      return null;
    return foundNode.depth(this.root, foundNode);
  }
  //level order for Each 
  //function that accepts a callback function as its parameter. levelOrderForEach should traverse the tree in breadth-first level order and call the callback on each node as it traverses, passing the whole node as an argument
  levelOrderForEach(callback){
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    const queue = [this.root];
    const printOrder = [];
    while (queue.length > 0){
      //get queue items left and right
      const node = queue.shift();
      if(node.left)
        queue.push(node.left);
      if(node.right)
        queue.push(node.right);
      callback(node);
    }
  }
  //inorder
  inOrderForEach(callback){
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    if(this.root)
      this.root.inOrderForEach(this.root, callback);
  }
  //preorder
  preOrderForEach(callback){
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    if(this.root)
      this.root.preOrderForEach(this.root, callback);
  }
  //postorder
  postOrderForEach(callback){
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    if(this.root)
      this.root.postOrderForEach(this.root, callback);
  }
  
}
