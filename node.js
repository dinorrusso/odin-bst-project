//node.js
////////////// NODE /////////////////
export class Node {
  data;
  left;
  right;
  constructor(data){
    this.data = data;
    this.left = null;
    this.right = null;
  }
  //insert
  insert(data){
    if(this.data == data){
      //error duplicate
      const errMsg = `Duplicate error, ${data}, is already in tree`;
      throw new Error(errMsg);
    }
    else if (this.data > data){
      //insert goes left
      if(this.left) //we have a left child
        this.left.insert(data);
      else //no child - create child
        this.left = new Node(data);
    }
    else {
      if(this.right) //we have a right child
        this.right.insert(data);
      else //no child - create child
        this.right = new Node(data);
    }
  }
  //delete
  delete(data){
    if(data < this.data && this.left)
      this.left = this.left.delete(data);
    else if (data > this.data && this.right)
        this.right = this.right.delete(data);
    else{
      if(this.data == data){
        if(this.right && this.left){ //there are two children
          //now there are two different approaches 
          //search left subtree and find biggest or 
          //search right subtree  and find the smallest for the replacement

          //we will go right
          let minVal = this.right.findMin();
          this.data = minVal; //overwrite
          this.right = this.right.delete(minVal); //delete the swapped value
        }
        else if (this.left)
          return this.left;
        else if (this.right)
          return this.right;
        else
          return null;
      }
    }
    return this;
  }
  //
  findMin(){
    if(this.left)
      return this.left.findMin();
    else
      return this.data;
  }
  //find
  find(data){
    if (this.data == data){
      const node = this;
      return node;
    }
    else if (data < this.data && this.left != null)
      return this.left.find(data);
    else if (data > this.data && this.right != null)
      return this.right.find(data);
    return null;
  }
  //inorder for Each
  //inorder
  inOrderForEach(currentNode, callback){
    //left, callback, right
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    if(currentNode){
      this.inOrderForEach(currentNode.left, callback);
      callback(currentNode);
      this.inOrderForEach(currentNode.right, callback);
    }
  }
  preOrderForEach(currentNode, callback){
    //callback, left, right
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    if(currentNode){
      callback(currentNode);
      this.inOrderForEach(currentNode.left, callback);
      this.inOrderForEach(currentNode.right, callback);
    }
  }
  //postorder
  //left, right, callback
  postOrderForEach(currentNode, callback){
    //callback, left, right
     if(!callback){
      //no callback
      const errMsg = `function error, requires a callback function as a parameter`;
      throw new Error(errMsg);
    }
    if(currentNode){
      this.inOrderForEach(currentNode.left, callback);
      this.inOrderForEach(currentNode.right, callback);
      callback(currentNode);
    }
  }
  //node to string for printing
  toStr(){
    let left = '';
    let right = '';
    if (this.left)
      left = this.left.data;
    if (this.right)
      right = this.right.data;
    return `(${left}) <- (${this.data}) -> (${right})`
    // console.log("(", this.left, ") <- (", this.data, 
    //   ") -> (", this.right, ")");
  }
}