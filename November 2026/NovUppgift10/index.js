let id = 0;
class RoomNode {
    constructor(id, name, dangerLevel) {
        this.id = id;
        this.name = name;
        this.dangerLevel = dangerLevel; // Heltal mellan -500 och 500

        // Pekare för korridor
        this.next = null;
        this.prev = null;
    }
}

class DungeonWorld {
    constructor(worldName) {
        this.worldName = worldName;
        this.roomList = [];
        this.head = null;
        this.tail = null;
        this.treeRoot = null;
    }

    generateRoomName() {
        const adj = ["Bloody", "Dark", "Silent", "Cursed", "Forgotten"];
        const noun = ["Hallway", "Niche", "Crypt", "Chamber", "Abyss"];
        const suffix = ["Hopelessness", "Despair", "Shadows", "Doom", "Echos"]
        const r = (arr) => arr[Math.floor(Math.random() * arr.length)];
        return `A ${r(adj)} ${r(noun)} of ${r(suffix)}`;
    }

    randomDangerLevel() {
        let Danger = 0;
        let PluMin;
        let Level = Math.floor(Math.random() * 500);
        let rng = Math.random();

        if (rng > 0.5) {
            PluMin = true;
        }
        else if (rng < 0.5) {
            PluMin = false;
        }
        else {
            console.log("Rng man");
        }

        if (PluMin == true) {
            Danger = Danger + Level;
        }
        else if (PluMin == false) {
            Danger = Danger - Level;
        }
        else {
            console.log("Idk man");
        }
        // console.log("1 " + PluMin);
        // console.log("2 " + Level);
        // console.log("3 " + rng);
        // console.log("4 " + Danger);
        return Danger
    }

    addRoomLast(room) {
        if (this.head === null) {
            this.head = room;
            this.tail = room;
            return;
        }
        room.prev = this.tail;
        this.tail.next = room;
        this.tail = room;
    }

    generateCorridor(numRooms) {
        for (let i = 0; i < numRooms; i++) {
            this.addRoomLast(
                new RoomNode(id++, this.generateRoomName(), this.randomDangerLevel()));
        }
    }

    printCorridor(reverse = false) {
        let current = reverse ? this.tail : this.head;
        while (current !== null) {
            console.log(current);
            current = reverse ? current.prev : current.next;
        }
    }

}

let World1 = new DungeonWorld("Acropolis");

World1.generateCorridor(15);

World1.printCorridor();