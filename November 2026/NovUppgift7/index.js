class List
{
    constructor()
    {
        this.firstNode = null;
        this.pNext = null;
        this.ram = new Array();
    }

    addFirst(node)
    {
        let temp = this.pNext;
        this.ram.push(node);
        this.pNext = this.ram.length - 1;
        this.ram[this.pNext].pNext = temp;
    }

    addLast(node){
        
        if(!this.firstNode)
        {
            this.firstNode = node;
        }
        else
        {
            this.getLast().pNext = node;
        }
    }

    getLast()
    {
        if (!this.firstNode){
            return;
        }
        let currentNode = this.firstNode;
        
        while (currentNode.pNext)
        {
            currentNode = currentNode.pNext;
        }
        return currentNode;
    }

    deleteLast()
    {
        if (!this.firstNode){
            return;
        }
        let currentNode = this.firstNode;
        let tempSave

        while (currentNode.pNext)
        {
            currentNode = currentNode.pNext;

            if (!currentNode.pNext)
            {
                console.log("test");
                currentNode.pNext = null;
            }
            else
            {
                tempSave = currentNode;
            }

            console.log("cN" + currentNode.data);
            console.log("TS" + tempSave.data);
        }

    }

    showAll()
    {
        let totalString = "";
        let currentNode = this.firstNode;
        while (currentNode)
        {
            totalString += currentNode.data + " - ";
            currentNode = currentNode.pNext;
        }

        console.log(totalString);
    }
}

class Node
{
    constructor(data=0)
    {
        this.pNext = null;
        this.pPrev = null;
        this.data = data;
    }
}


list1 = new List();

list1.addLast(new Node(10));
list1.addLast(new Node(20));
list1.addLast(new Node(30));
list1.addLast(new Node(40));
list1.addLast(new Node(50));

list1.showAll();
list1.deleteLast();
list1.showAll();