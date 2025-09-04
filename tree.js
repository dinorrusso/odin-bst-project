//tree.js
import {Node} from './node.js';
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
    // node.print();

    //recursively build left and right subtrees
    // console.log('building left')
    node.left = this.buildTree(arr, start, midPoint-1);
    // console.log('building right')
    node.right = this.buildTree(arr, midPoint + 1, end);
   
    return node;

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
  //preorder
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
