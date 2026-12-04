const roomName1 = [
    "Pillars",
    "Corridor",
    "Catacombs",
    "Tomb",
    "Graves"
];

const roomName2 = [
    " of Terror",
    " of Fear",
    " of Testicular Torsion",
    " of Spontanious Errection",
    " of Calamity"
];

function getCompleteName()
{
    return roomName1[getRandomInt(roomName1.length)] + roomName2[getRandomInt(roomName2.length)];
}

function getRandomInt(max)
{
    return Math.floor(Math.random() * max);
}

class Room
{
    constructor(id)
    {
        this.name = getCompleteName();
        this.id = id;
        this.exits = [];
    }
}

class World
{
    constructor(name, dimensions)
    {
        this.name = name;
        this.worldSize = dimensions;
        this.roomList = [];
        this.generateSpecialStringWorld();
        // if (dimensions[1] == 1)
        // {
        //     this.generateStringWorld();
        //     console.log("Making a string world");
        // }
        // else
        // {
        //     this.generateRectangleWorld();
        //     console.log("Making a rectangle world");
        // }
    }

    showWorld() {
        this.roomList.forEach((room) => {
            console.log(room);
        })
    }

    pathFind() {
        

    }

    showMap() // AI GENERATED CODE (just wanted help visualising it)
    {
        const [worldX, worldY] = this.worldSize;
        const lines = [];

        for (let y = 0; y < worldY; y++)
        {
            let roomRow = "";
            let linkRow = "";

            for (let x = 0; x < worldX; x++)
            {
                const room = this.roomList[y * worldX + x];

                roomRow += "[" + String(room.id).padStart(2, "0") + "]";
                roomRow += room.exits.includes(room.id + 1) ? "---" : "   ";

                linkRow += room.exits.includes(room.id + worldX) ? " |  " : "    ";
                linkRow += "   ";
            }

            lines.push(roomRow.trimEnd());
            if (y < worldY - 1)
                lines.push(linkRow.trimEnd());
        }

        console.log(lines.join("\n"));
    }
    
    generateRectangleWorld()
    {
        const [worldX, worldY] = this.worldSize
        let worldDimensions = worldX * worldY

        for (let index = 0; index < worldDimensions; index++) 
        {
            const r = new Room(index);
            const x = index % worldX;
            const y = Math.floor(index / worldX);

            if (y > 0) r.exits.push(index - worldX);
            
            if (y < worldY - 1) r.exits.push(index + worldX);

            if (x > 0) r.exits.push(index - 1);

            if (x < worldX - 1) r.exits.push(index + 1);

            this.roomList.push(r);
        }
    }

    generateStringWorld() 
    {
        const numberOfRooms = this.worldSize[0] * this.worldSize[1];

        for (let index = 0; index < numberOfRooms; index++) {
            const r = new Room(index);
            
            if(index > 0) r.exits.push(index-1);
            if(index < numberOfRooms - 1) r.exits.push(index+1);

            this.roomList.push(r);
        }
    }

    generateSpecialStringWorld()
    {
        const numberOfRooms = this.worldSize[0] * this.worldSize[1];
        let sidePath = null;

        for (let index = 0; index < numberOfRooms; index++) {
            const r = new Room(index);
            let numberOfSidePath = getRandomInt(numberOfRooms - index);
            if(index > 0) r.exits.push(index-1);
            if(index < numberOfRooms - 1) r.exits.push(index+numberOfSidePath+1);

            this.roomList.push(r);

            
            if (numberOfSidePath > 0)
            {
                sidePath = this.generateSidePath(numberOfSidePath, index + 1);
                index = index + numberOfSidePath;
                r.exits.push(sidePath);
            }
            
        }
    }

    generateSidePath(limit, currentIndex)
    {
        let firstRoom = null;

        for (let index = currentIndex; index < limit + currentIndex; index++) {
            const r = new Room(index);
            
            if (index == currentIndex){
                firstRoom = r;
            }
            if(index > 0) r.exits.push(index-1);
            if(index < limit - 1) r.exits.push(index+1);
            this.roomList.push(r);
        }

        return firstRoom.id;
    }
}


let a = new World("Test" , [10,1]);
a.showWorld();
a.showMap();
a.pathFind()