//console.log("hello world");
//this projec is
//FOR IMEPLEMENTING PREFIX TREE 
//TYPEscript
//
//
//    
//
class TrieNode {
  idx: number
  children: { [key: string]: TrieNode } | null = null
  endofWord: boolean = false
  constructor(idx: number) {
    this.idx = idx;
  }
}


class Trie {
  root: TrieNode;
  constructor() {
    this.root = new TrieNode(0)
  }

  addWord(word: string): void {
    // SO THIS FUNCITON SHOULD ADD 
    // A NEW WORD TO THE TREE
    // ADDING A NEW WORD MEANS:
    // 1. TRAVERSING THE WORD CHARACTER BY CHARCTER
    // 2. TRAVSERING THE TREE TO LOCATE THE CHARACTER
    // 3. ADDING THE CHARACTER
    var currentNode: TrieNode = this.root;
    for (var char of word) {
      if (!(char in currentNode.children!)) {
        currentNode.children![char] = new TrieNode(currentNode.idx + 1);
      }
      currentNode = currentNode.children![char]
    }
    currentNode.endofWord = true;
  }

  findWord() {
    return

  }

  visualize(root: TrieNode): void {
    if (!root.children) {
      return;
    }
    console.log("digraph D {\n")
    for (let key of Object.keys(root.children)) {
      console.log(`ROOT${root.children[key].idx} -> ROOT${root.children[key].idx + 1}[label=${key}]`)
      this.visualize(root.children[key])
    }
    console.log("}\n")
  }
}


const trie = new Trie()

trie.addWord(
  "hello"
);

trie.addWord("helium");

trie.visualize(trie.root);
